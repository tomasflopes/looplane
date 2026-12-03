import { describe, expect, it } from "vitest";

import { loadChallenges } from "@/lib/challenges/loader";
import { createRngFromSeed } from "@/lib/rng";

const seed = (n: number) => {
  const b = Buffer.alloc(32);
  b.writeUInt32BE(n);
  return b;
};

/** The worked example from each problem statement, as the solver sees it. */
const examples: Record<string, { value: unknown; answer: string }> = {
  "f1-001": { value: [92031, 88412, 95120, 90007, 91555], answer: "88412" },
  "f1-002": { value: [1, 3, 11, 2, 10], answer: "59" },
  "f1-003": {
    value: [90500, 91200, 89900, 89900, 88100, 90000],
    answer: "3",
  },
  "f1-004": {
    value: { stint: 3, laps: [90000, 85000, 86000, 84000, 92000, 83000] },
    answer: "255000",
  },
  "f1-005": {
    value: [
      [85000, 84000, 86000, 85500],
      [84500, 84200, 85000, 85600],
      [86000, 84900, 84800, 85400],
    ],
    answer: "3",
  },
  "mobility-001": { value: [3, 7, 2, 5], answer: "17" },
  "mobility-002": { value: [4, 12, 7, 12, 3, 9], answer: "2" },
  "mobility-003": { value: [12, -3, 8, -10, 6], answer: "17" },
  "mobility-004": { value: "GGRRRGGGGYRRGGG", answer: "4" },
  "mobility-005": {
    value: [
      [1, 5, 2, 0],
      [3, 9, 1, 4],
      [2, 2, 8, 5],
    ],
    answer: "20",
  },
  "cars-001": {
    value: { limit: 50, speeds: [48, 52, 50, 61, 35, 51] },
    answer: "3",
  },
  "cars-002": {
    value: ["AB-17-CD", "XZ-77-QR", "MN-40-PL", "GT-05-SS"],
    answer: "2",
  },
  "cars-003": {
    value: { length: 500, range: 200, stations: [90, 180, 250, 340, 420] },
    answer: "2",
  },
  "cars-004": {
    value: ["red", "blue", "white", "blue", "red", "grey", "white"],
    answer: "blue",
  },
  "cars-005": {
    value: {
      size: 2,
      grid: [
        [0, 0, 0, 1, 0],
        [1, 0, 1, 0, 0],
        [1, 1, 1, 1, 1],
      ],
    },
    answer: "3",
  },
  "medicine-001": { value: [72, 58, 100, 101, 60, 45], answer: "3" },
  "medicine-002": { value: [368, 380, 379, 392, 381], answer: "3" },
  "medicine-003": {
    value: { patient: "A+", donors: ["O-", "B+", "A-", "AB+", "O+"] },
    answer: "3",
  },
  "medicine-004": { value: "ATGCCAATGGGTCCAATG", answer: "ATG" },
  "medicine-005": {
    value: [
      [5, 2, 3, 3],
      [1, 4, 1, 8],
      [0, 2, 6, 7],
    ],
    answer: "3",
  },
};

describe("challenge catalogue", () => {
  it("has five challenges in every theme, ending on an advanced matrix one", async () => {
    const definitions = await loadChallenges(true);
    const byTheme = new Map<string, typeof definitions>();
    for (const d of definitions)
      byTheme.set(d.metadata.theme, [
        ...(byTheme.get(d.metadata.theme) ?? []),
        d,
      ]);
    expect([...byTheme.keys()].sort()).toEqual([
      "cars",
      "f1",
      "medicine",
      "mobility",
    ]);
    for (const list of byTheme.values()) {
      expect(list).toHaveLength(5);
      const last = list.find((d) => d.metadata.sequence === 5)!;
      expect(last.metadata.difficulty).toBe("advanced");
      expect(last.metadata.input.type).toBe("integer-matrix");
      for (const d of list.filter((d) => d.metadata.sequence < 5))
        expect(d.metadata.difficulty).not.toBe("advanced");
    }
  });

  it("solves the worked example in every problem statement", async () => {
    const definitions = await loadChallenges(true);
    expect(Object.keys(examples).sort()).toEqual(
      definitions.map((d) => d.metadata.id).sort(),
    );
    for (const d of definitions) {
      const example = examples[d.metadata.id];
      expect(d.solve(example.value), d.metadata.id).toBe(example.answer);
      // The answer the statement gives must appear in it.
      expect(d.problem, d.metadata.id).toContain(`\`${example.answer}\``);
    }
  });

  it("generates inputs too large to solve by hand", async () => {
    for (const d of await loadChallenges(true))
      for (let n = 0; n < 25; n++) {
        const input = d.generate(createRngFromSeed(seed(n)));
        const tokens = input.display.split(/\s+/).filter(Boolean).length;
        const characters = input.display.replace(/\s/g, "").length;
        expect(
          Math.max(tokens, characters / 3),
          `${d.metadata.id} seed ${n}`,
        ).toBeGreaterThanOrEqual(300);
      }
  });

  it("gives well-formed answers of the declared type for many inputs", async () => {
    for (const d of await loadChallenges(true))
      for (let n = 0; n < 200; n++) {
        const input = d.generate(createRngFromSeed(seed(n)));
        const answer = d.solve(input.value);
        if (d.metadata.output.type === "integer")
          expect(answer, d.metadata.id).toMatch(/^-?\d+$/);
        else expect(answer, d.metadata.id).toMatch(/^\S+$/);
      }
  });
});
