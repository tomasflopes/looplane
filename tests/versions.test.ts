import crypto from "node:crypto";

import { beforeEach, describe, expect, it } from "vitest";

import { loadChallenges } from "@/lib/challenges/loader";
import { syncChallenge } from "@/lib/challenges/sync";
import type { ChallengeDefinition } from "@/lib/challenges/types";
import { database } from "@/lib/container";
import { getChallengeStatus } from "@/lib/progress";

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

  it("asks for a new solve after a major update", async () => {
    await syncChallenge(database, edit({ version: 2 }));
    expect(await status()).toBe("AVAILABLE");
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
