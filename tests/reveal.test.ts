import crypto from "node:crypto";

import { describe, expect, it } from "vitest";

import { database } from "@/lib/container";
import { getChallengeStatus, REVEAL_AFTER_ATTEMPTS } from "@/lib/progress";
import { revealSolution, submitAnswer } from "@/lib/submissions";

import { makeStudent } from "./helpers";

const enabled = Boolean(process.env.TEST_DATABASE_URL);

/**
 * Two consecutive challenges far past the real ones, so the first has no
 * predecessor and is open, and the second depends on it.
 */
async function makeChain() {
  const theme = await database.themes.findBySlug("medicine");
  const sequence = 100000 + Math.floor(Math.random() * 1000000) * 2;
  const base = {
    title: "t",
    subtitle: "s",
    difficulty: "beginner" as const,
    publishedAt: new Date("2020-01-01T00:00:00Z"),
    sourcePath: "x",
    contentHash: null,
    inputType: "integer-list",
    outputType: "integer",
    version: 1,
  };
  const [first, second] = await Promise.all(
    [sequence, sequence + 1].map((s) =>
      database.challenges.create({
        slug: `chain-${crypto.randomUUID()}`,
        themeId: theme!.id,
        sequence: s,
      }),
    ),
  );
  const v1 = await database.challenges.createVersion({
    ...base,
    challengeId: first.id,
  });
  const next = await database.challenges.createVersion({
    ...base,
    challengeId: second.id,
  });
  return { first, v1, next };
}

async function setUp(wrongAttempts: number) {
  const student = await makeStudent("reveal");
  const { first, v1, next } = await makeChain();
  for (let i = 0; i < wrongAttempts; i++)
    await database.progress.recordAttempt({
      studentId: student.id,
      challengeId: first.id,
      challengeVersionId: v1.id,
      now: new Date(Date.now() - 60000),
      solved: false,
    });
  return { student, v1, next };
}

describe.skipIf(!enabled)("revealing the walkthrough", () => {
  it("is refused before enough wrong attempts", async () => {
    const { student, v1, next } = await setUp(REVEAL_AFTER_ATTEMPTS - 1);
    const result = await revealSolution(student.id, v1.id);
    expect(result.ok).toBe(false);
    expect((await getChallengeStatus(database, student.id, v1.id)).kind).toBe(
      "AVAILABLE",
    );
    expect((await getChallengeStatus(database, student.id, next.id)).kind).toBe(
      "LOCKED_PREVIOUS_CHALLENGE",
    );
  });

  it("unlocks the next challenge without counting as solved", async () => {
    const { student, v1, next } = await setUp(REVEAL_AFTER_ATTEMPTS);
    expect((await revealSolution(student.id, v1.id)).ok).toBe(true);

    const status = await getChallengeStatus(database, student.id, v1.id);
    expect(status.kind).toBe("REVEALED");
    expect((await getChallengeStatus(database, student.id, next.id)).kind).toBe(
      "AVAILABLE",
    );
    const progress = await database.progress.find(student.id, v1.id);
    expect(progress?.solvedAt).toBeNull();
    expect(progress?.revealedAt).not.toBeNull();
  });

  it("stops taking answers once revealed", async () => {
    const { student, v1 } = await setUp(REVEAL_AFTER_ATTEMPTS);
    await revealSolution(student.id, v1.id);
    const result = await submitAnswer(student.id, v1.id, "1");
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/revealed/);
  });

  it("cannot reveal a locked challenge", async () => {
    const { student, next } = await setUp(0);
    expect((await revealSolution(student.id, next.id)).ok).toBe(false);
  });
});
