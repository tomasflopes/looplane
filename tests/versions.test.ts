import crypto from "node:crypto";

import { beforeEach, describe, expect, it } from "vitest";

import { listStudents, listSubmissionRows } from "@/lib/admin";
import { loadChallenges } from "@/lib/challenges/loader";
import { syncChallenge } from "@/lib/challenges/sync";
import type { ChallengeDefinition } from "@/lib/challenges/types";
import { database } from "@/lib/container";
import {
  countsAsSolved,
  getChallengeStatus,
  isOpen,
  REVEAL_AFTER_ATTEMPTS,
} from "@/lib/progress";
import { revealSolution, submitAnswer } from "@/lib/submissions";

import { currentVersionOf, makeStudent } from "./helpers";

const enabled = Boolean(process.env.TEST_DATABASE_URL);

describe.skipIf(!enabled)("major and minor versions", () => {
  let base: ChallengeDefinition;
  let studentId: string;

  /** The same challenge with some of its metadata changed. */
  const edit = (metadata: Partial<ChallengeDefinition["metadata"]>) => ({
    ...base,
    metadata: { ...base.metadata, ...metadata },
  });
  const status = async () =>
    (
      await getChallengeStatus(
        database,
        studentId,
        (await currentVersionOf(base.metadata.id)).id,
      )
    ).kind;

  beforeEach(async () => {
    const [real] = await loadChallenges();
    base = {
      ...real,
      metadata: {
        ...real.metadata,
        id: `version-${crypto.randomUUID()}`,
        sequence: 2000000 + crypto.randomInt(1000000) * 2,
        version: 1,
        minor: 0,
        publishedAt: "2020-01-01T00:00:00Z",
      },
    };
    await syncChallenge(database, base);
    studentId = (await makeStudent("versions")).id;
    const version = await currentVersionOf(base.metadata.id);
    await database.progress.recordAttempt({
      studentId,
      challengeId: version.challengeId,
      challengeVersionId: version.id,
      now: new Date(),
      solved: true,
    });
  });

  it("keeps a solve across a minor update", async () => {
    await syncChallenge(database, edit({ minor: 1, title: "Clearer title" }));
    const version = await currentVersionOf(base.metadata.id);
    expect(version).toMatchObject({
      version: 1,
      minor: 1,
      title: "Clearer title",
    });
    expect(await status()).toBe("SOLVED");
  });

  describe("after a major update", () => {
    const attempt = async (solved: boolean, times = 1) => {
      const version = await currentVersionOf(base.metadata.id);
      for (let i = 0; i < times; i++)
        await database.progress.recordAttempt({
          studentId,
          challengeId: version.challengeId,
          challengeVersionId: version.id,
          now: new Date(Date.now() - 60000),
          solved,
        });
    };
    const currentStatus = async () =>
      getChallengeStatus(
        database,
        studentId,
        (await currentVersionOf(base.metadata.id)).id,
      );
    const teacherRow = async () => {
      const { challengeId } = await currentVersionOf(base.metadata.id);
      return (await listSubmissionRows()).find(
        (r) => r.studentId === studentId && r.challengeId === challengeId,
      );
    };

    beforeEach(() => syncChallenge(database, edit({ version: 2 })));

    it("shows the earlier solve and keeps the challenge open", async () => {
      const now = await currentStatus();
      expect(now.kind).toBe("SOLVED_OLD_VERSION");
      expect(isOpen(now)).toBe(true);
      expect(countsAsSolved(now)).toBe(true);
    });

    it("stays unsolved for a student who never solved it", async () => {
      studentId = (await makeStudent("newcomer")).id;
      const now = await currentStatus();
      expect(now.kind).toBe("AVAILABLE");
      expect(countsAsSolved(now)).toBe(false);
    });

    it("takes answers for the new version", async () => {
      const { id } = await currentVersionOf(base.metadata.id);
      // The made-up challenge has no files, so get past the status check only.
      const result = await submitAnswer(studentId, id, "1");
      expect(result.message).not.toMatch(/already been solved|not available/);
    });

    it("becomes plainly solved once the new version is solved", async () => {
      await attempt(true);
      expect(await status()).toBe("SOLVED");
    });

    it("can still reveal the new walkthrough and count as solved", async () => {
      await attempt(false, REVEAL_AFTER_ATTEMPTS);
      const { id } = await currentVersionOf(base.metadata.id);
      expect((await revealSolution(studentId, id)).ok).toBe(true);
      const now = await currentStatus();
      expect(now.kind).toBe("REVEALED");
      expect(countsAsSolved(now)).toBe(true);
    });

    it("tells the teacher it was solved in an old version", async () => {
      const row = await teacherRow();
      expect(row?.status).toBe("solved-old-version");
      expect(row?.solvedAt).toBeTruthy();
      expect(row?.attempts).toBe(0);
    });

    it("counts a challenge solved in both versions once", async () => {
      await attempt(true);
      const student = (await listStudents()).find((s) => s.id === studentId);
      expect(student?.solvedCount).toBe(1);
      expect((await teacherRow())?.status).toBe("solved");
    });
  });

  it("refuses a change that raises neither number", async () => {
    await expect(
      syncChallenge(database, edit({ title: "Clearer title" })),
    ).rejects.toThrow(/Raise minor/);
  });

  it("refuses a minor update that is older, scheduled or changes types", async () => {
    await expect(
      syncChallenge(
        database,
        edit({ minor: 1, publishedAt: "2999-01-01T00:00:00Z" }),
      ),
    ).rejects.toThrow(/future/);
    await expect(
      syncChallenge(
        database,
        edit({
          minor: 1,
          output: {
            type: base.metadata.output.type === "text" ? "integer" : "text",
          },
        }),
      ),
    ).rejects.toThrow(/Raise version/);
    await syncChallenge(database, edit({ minor: 2 }));
    await expect(syncChallenge(database, edit({ minor: 1 }))).rejects.toThrow(
      /older/,
    );
  });
});
