import type { Repositories } from "@/lib/ports";
import "server-only";

export type ChallengeStatus =
  | { kind: "LOCKED_NOT_PUBLISHED"; publishedAt: Date }
  | { kind: "LOCKED_PREVIOUS_CHALLENGE"; previousChallengeId: string }
  | { kind: "AVAILABLE" }
  | { kind: "SOLVED"; solvedAt: Date }
  /** Solved before a new major version came out. Open to be solved again. */
  | { kind: "SOLVED_OLD_VERSION" }
  | { kind: "REVEALED"; revealedAt: Date; solvedOldVersion: boolean };

/** Wrong attempts a student needs before they can reveal the walkthrough. */
export const REVEAL_AFTER_ATTEMPTS = 5;

/** Whether the challenge still takes answers from the student. */
export const takesAnswers = (status?: ChallengeStatus) =>
  status?.kind === "AVAILABLE" || status?.kind === "SOLVED_OLD_VERSION";

/** Whether the student can open the challenge page and fetch its input. */
export const isOpen = (status?: ChallengeStatus) =>
  takesAnswers(status) ||
  status?.kind === "SOLVED" ||
  status?.kind === "REVEALED";

/** Whether the student solved the challenge in any of its versions. */
export const countsAsSolved = (status?: ChallengeStatus) =>
  status?.kind === "SOLVED" ||
  status?.kind === "SOLVED_OLD_VERSION" ||
  (status?.kind === "REVEALED" && status.solvedOldVersion);

/**
 * Resolve the availability of a single challenge version for a student.
 *
 * Takes the repositories to read through, so a caller inside a transaction
 * passes that transaction's repositories and the check sees the same snapshot
 * as the write that depends on it.
 *
 * The rules, in order:
 *   1. A version published in the future is locked.
 *   2. A version already solved is solved.
 *   3. A version whose walkthrough the student revealed is revealed. It stays
 *      open to read, but takes no more answers.
 *   4. A challenge solved in another version is open and shown as solved in an
 *      old version, so a new version does not hide the earlier work.
 *   5. The first challenge of a theme is always available.
 *   6. Every later challenge requires the previous challenge of the same theme
 *      to be finished (solved or revealed), in ANY of its versions. Otherwise
 *      publishing a v2 would re-lock everything after it for students who had
 *      already got past it. Revealing counts so that one challenge a student
 *      cannot crack does not block the rest of the theme for good.
 *      Admins skip this rule so they can preview and test any challenge.
 */
export async function getChallengeStatus(
  repositories: Repositories,
  studentId: string,
  challengeVersionId: string,
  now = new Date(),
): Promise<ChallengeStatus> {
  const statuses = await getChallengeStatuses(
    repositories,
    studentId,
    [challengeVersionId],
    now,
  );
  const status = statuses.get(challengeVersionId);
  if (!status) throw new Error("Challenge version not found");
  return status;
}

/**
 * The same rules for many versions at once, with a fixed number of queries,
 * so listing pages do not fan out one request per challenge.
 */
export async function getChallengeStatuses(
  repositories: Repositories,
  studentId: string,
  challengeVersionIds: string[],
  now = new Date(),
): Promise<Map<string, ChallengeStatus>> {
  const statuses = new Map<string, ChallengeStatus>();
  if (!challengeVersionIds.length) return statuses;

  const versions =
    await repositories.challenges.findVersions(challengeVersionIds);
  const progress = await repositories.progress.findMany(
    studentId,
    challengeVersionIds,
  );
  const progressByVersion = new Map(
    progress.map((p) => [p.challengeVersionId, p]),
  );

  const themeIds = [...new Set(versions.map((v) => v.challenge.themeId))];
  const siblings = await repositories.challenges.listByThemes(themeIds);
  const byKey = new Map(siblings.map((c) => [`${c.themeId}:${c.sequence}`, c]));
  const previousOf = (v: (typeof versions)[number]) =>
    byKey.get(`${v.challenge.themeId}:${v.challenge.sequence - 1}`);
  const isAdmin =
    (await repositories.users.findById(studentId))?.role === "ADMIN";
  const finishedPrevious = await repositories.progress.finishedChallengeIds(
    studentId,
    versions
      .map((v) => previousOf(v)?.id)
      .filter((id): id is string => Boolean(id)),
  );
  // Checked after the current version's own solve, so for a version that is
  // not solved this means "solved in another version".
  const solvedInAnyVersion = await repositories.progress.solvedChallengeIds(
    studentId,
    versions.map((v) => v.challengeId),
  );

  for (const version of versions) {
    if (version.publishedAt > now) {
      statuses.set(version.id, {
        kind: "LOCKED_NOT_PUBLISHED",
        publishedAt: version.publishedAt,
      });
      continue;
    }
    const own = progressByVersion.get(version.id);
    if (own?.solvedAt) {
      statuses.set(version.id, { kind: "SOLVED", solvedAt: own.solvedAt });
      continue;
    }
    if (own?.revealedAt) {
      statuses.set(version.id, {
        kind: "REVEALED",
        revealedAt: own.revealedAt,
        solvedOldVersion: solvedInAnyVersion.has(version.challengeId),
      });
      continue;
    }
    if (solvedInAnyVersion.has(version.challengeId)) {
      statuses.set(version.id, { kind: "SOLVED_OLD_VERSION" });
      continue;
    }
    if (version.challenge.sequence === 1) {
      statuses.set(version.id, { kind: "AVAILABLE" });
      continue;
    }
    // No previous challenge means this is the head of its own chain. Content
    // authoring keeps sequences contiguous, so this is only a safety net.
    const previous = previousOf(version);
    statuses.set(
      version.id,
      isAdmin || !previous || finishedPrevious.has(previous.id)
        ? { kind: "AVAILABLE" }
        : {
            kind: "LOCKED_PREVIOUS_CHALLENGE",
            previousChallengeId: previous.slug,
          },
    );
  }
  return statuses;
}
