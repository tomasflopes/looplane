import type { Database } from "@/lib/ports";

import { contentHash, relativeSourcePath } from "./authoring";
import type { ChallengeDefinition } from "./types";

/**
 * Bring one challenge in the database up to date with its files.
 *
 *   - A new `version` is a major update: it gets its own row, so every student
 *     gets a new input and starts over on the challenge.
 *   - A higher `minor` changes the existing row in place, so solves, attempts
 *     and inputs all stay as they are.
 *   - Any other change to a published version is refused.
 */
export async function syncChallenge(
  database: Database,
  definition: ChallengeDefinition,
  now = new Date(),
) {
  const m = definition.metadata;
  const name = `${m.id}@${m.version}.${m.minor}`;
  const theme = await database.themes.findBySlug(m.theme);
  if (!theme)
    throw new Error(
      `Challenge ${m.id} refers to unknown theme ${m.theme}. Seed themes first.`,
    );
  const existingChallenge = await database.challenges.findBySlug(m.id);
  if (
    existingChallenge &&
    (existingChallenge.themeId !== theme.id ||
      existingChallenge.sequence !== m.sequence)
  )
    throw new Error(
      `Challenge ${m.id} already exists with a different theme or sequence. Create a new challenge id instead of moving an existing one.`,
    );
  const challenge =
    existingChallenge ??
    (await database.challenges.create({
      slug: m.id,
      themeId: theme.id,
      sequence: m.sequence,
    }));
  const existing = await database.challenges.findVersionByNumber(
    challenge.id,
    m.version,
  );
  const data = {
    minor: m.minor,
    title: m.title,
    subtitle: m.subtitle,
    difficulty: m.difficulty,
    publishedAt: new Date(m.publishedAt),
    sourcePath: relativeSourcePath(definition),
    contentHash: contentHash(definition),
    inputType: m.input.type,
    outputType: m.output.type,
  };

  if (!existing) {
    await database.challenges.createVersion({
      challengeId: challenge.id,
      version: m.version,
      ...data,
    });
    return;
  }

  if (m.minor < existing.minor)
    throw new Error(
      `Challenge ${name} is older than the published ${m.version}.${existing.minor}.`,
    );

  if (m.minor > existing.minor) {
    if (
      existing.inputType !== data.inputType ||
      existing.outputType !== data.outputType
    )
      throw new Error(
        `Challenge ${name} changes the input or output type. Raise version instead of minor.`,
      );
    // The version is already open, so a later date would lock it again.
    if (data.publishedAt > now && data.publishedAt > existing.publishedAt)
      throw new Error(
        `Challenge ${name} is a minor update and goes live on sync, so publishedAt cannot be in the future.`,
      );
    await database.challenges.updateVersion(existing.id, data);
    return;
  }

  const changed = (
    ["title", "subtitle", "difficulty", "publishedAt"] as const
  ).some((key) => String(existing[key]) !== String(data[key]));
  if (
    changed ||
    (existing.contentHash && existing.contentHash !== data.contentHash)
  )
    throw new Error(
      `Challenge ${name} is already published but changed on disk. Raise minor to keep students' progress, or version if the input or the answer changed.`,
    );
  await database.challenges.updateVersionSource(existing.id, {
    sourcePath: data.sourcePath,
    contentHash: data.contentHash,
  });
}
