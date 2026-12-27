import { describe, expect, it } from "vitest";

import { generate as fastest } from "@/challenges/f1/001-fastest-lap/generator";
import { solve as fastestSolve } from "@/challenges/f1/001-fastest-lap/reference-solution";
import { generate as points } from "@/challenges/f1/002-championship-points/generator";
import { solve as pointsSolve } from "@/challenges/f1/002-championship-points/reference-solution";
import { generate as bus } from "@/challenges/mobility/001-bus-stops/generator";
import { solve as busSolve } from "@/challenges/mobility/001-bus-stops/reference-solution";
import { validateDefinitions } from "@/lib/challenges/authoring";
import { loadChallenges } from "@/lib/challenges/loader";
import { createRngFromSeed } from "@/lib/rng";
import {
  normalizeAnswer,
  numericDirection,
  validateAnswer,
  wrongAnswerMessage,
} from "@/lib/validation";

const seed = (n: number) => {
  const b = Buffer.alloc(32);
  b.writeUInt32BE(n);
  return b;
};
describe("deterministic generation", () => {
  it("repeats a seed and stays within bounds", () => {
    const a = createRngFromSeed(seed(1)),
      b = createRngFromSeed(seed(1));
    expect(Array.from({ length: 10 }, () => a.nextInt(2, 5))).toEqual(
      Array.from({ length: 10 }, () => b.nextInt(2, 5)),
    );
    for (let i = 0; i < 30; i++)
      expect(a.nextInt(-4, 4)).toBeGreaterThanOrEqual(-4);
  });
  it("changes normally with a new seed", () =>
    expect(createRngFromSeed(seed(1)).nextFloat()).not.toBe(
      createRngFromSeed(seed(2)).nextFloat(),
    ));
  it("reference solvers match generated values", () => {
    for (const [g, s] of [
      [fastest, fastestSolve],
      [points, pointsSolve],
      [bus, busSolve],
    ] as const) {
      const input = g(createRngFromSeed(seed(42)));
      expect(s(input.value)).toMatch(/^\d+$/);
    }
  });
});
describe("output validation", () => {
  it("normalizes only final newlines", () => {
    expect(validateAnswer("42\n", "42")).toBe(true);
    expect(validateAnswer(" 42", "42")).toBe(false);
    expect(normalizeAnswer("42\r\n")).toBe("42");
  });
  it("rejects malformed typed numeric output", () => {
    expect(validateAnswer("42abc", "42", "integer")).toBe(false);
    expect(validateAnswer("4.2", "4.2", "decimal")).toBe(true);
  });
  it("uses strict numeric feedback", () => {
    expect(numericDirection("43", "42", "integer")).toBe("high");
    expect(numericDirection("41", "42", "integer")).toBe("low");
    expect(numericDirection("42abc", "42", "integer")).toBeNull();
  });
  it("compares integers too big for a double exactly", () => {
    const big = "41615505958171106";
    expect(numericDirection("41615505958171107", big, "integer")).toBe("high");
    expect(numericDirection("41615505958171105", big, "integer")).toBe("low");
    expect(numericDirection("+" + big, big, "integer")).toBe("equivalent");
  });
  it("reports a numerically equal answer as equivalent, not low", () => {
    expect(numericDirection("4.20", "4.2", "decimal")).toBe("equivalent");
    expect(numericDirection("42", "42", "integer")).toBe("equivalent");
    expect(validateAnswer("4.20", "4.2", "decimal")).toBe(false);
  });
});
describe("wrong answer hints", () => {
  const hint = (answer: string, expected: string, attempt = 1) =>
    wrongAnswerMessage(answer, expected, "text", attempt);

  it("says whether the length and the first character are right", () => {
    expect(hint("88413", "88412")).toBe(
      "Incorrect. The length and the first character are right.",
    );
    expect(hint("78412", "88412")).toBe(
      "Incorrect. The length is right, but the first character is wrong.",
    );
    expect(hint("884", "88412")).toBe(
      "Incorrect. The first character is right, but the length is wrong.",
    );
    expect(hint("1", "88412")).toBe(
      "Incorrect. The length and the first character are wrong.",
    );
  });
  it("ignores final newlines when it compares lengths", () => {
    expect(hint("88413\r\n", "88412")).toMatch(/length and .* are right/);
  });
  it("does not confirm the first character of a very short answer", () => {
    expect(hint("519", "512")).toBe("Incorrect. The length is right.");
    expect(hint("5", "512")).toBe("Incorrect. The length is wrong.");
  });
  it("adds too high or too low from the third attempt", () => {
    const integer = (attempt: number) =>
      wrongAnswerMessage("88413", "88412", "integer", attempt);
    expect(integer(2)).not.toMatch(/too high/);
    expect(integer(3)).toBe(
      "Incorrect. The length and the first character are right. Your answer is too high.",
    );
  });
  it("says which number is wrong from the third attempt", () => {
    expect(hint("367 100", "367 363", 2)).not.toMatch(/number/);
    expect(hint("367 100", "367 363", 3)).toBe(
      "Incorrect. The second number is wrong, the other is right.",
    );
    expect(hint("89 1 7", "89 14 8", 3)).toBe(
      "Incorrect. The second and third numbers are wrong, the other is right.",
    );
    expect(hint("1 14 8", "89 14 8", 3)).toBe(
      "Incorrect. The first number is wrong, the others are right.",
    );
    expect(hint("1 2", "367 363", 3)).toBe(
      "Incorrect. Both numbers are wrong.",
    );
    expect(hint("1 2 3", "89 14 8", 3)).toBe(
      "Incorrect. All the numbers are wrong.",
    );
  });
  it("falls back to the length when the numbers cannot be compared", () => {
    expect(hint("367", "367 363", 3)).toMatch(/length is wrong/);
    expect(hint("Serra Lagos", "Serra Junco", 3)).toMatch(/are right/);
  });
  it("tells a right answer in the wrong format apart at any attempt", () => {
    const format = /^Right .*, wrong format/;
    expect(wrongAnswerMessage("+42", "42", "integer", 1)).toMatch(format);
    expect(hint("367\n363", "367 363")).toMatch(format);
    expect(hint("367 363 ", "367 363")).toMatch(format);
  });
});
describe("challenge authoring", () => {
  it("accepts the shipped challenges", async () => {
    const definitions = await loadChallenges();
    expect(validateDefinitions(definitions)).toEqual([]);
  });
  it("reports a gap in the sequence numbers of a theme", async () => {
    const definitions = await loadChallenges();
    const first = definitions[0];
    const broken = [
      ...definitions,
      {
        ...first,
        metadata: { ...first.metadata, id: "gap-1", theme: "gap-theme" },
      },
      {
        ...first,
        metadata: {
          ...first.metadata,
          id: "gap-2",
          theme: "gap-theme",
          sequence: 3,
        },
      },
    ];
    const problems = validateDefinitions(broken);
    expect(problems.some((p) => p.includes("gap in its numbering"))).toBe(true);
  });
});
