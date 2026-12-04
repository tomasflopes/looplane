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
  "cyber-001": {
    value: [200, 401, 404, 403, 200, 500, 401, 302],
    answer: "3",
  },
  "cyber-002": {
    value: { shift: 3, cipher: "KHOOR ZRUOG" },
    answer: "HELLO WORLD",
  },
  "cyber-003": {
    value: [
      "ana FAIL",
      "rui FAIL",
      "ana FAIL",
      "rui OK",
      "ana FAIL",
      "rui FAIL",
      "rui FAIL",
    ],
    answer: "1",
  },
  "cyber-004": {
    value: ["Tr0ub4dor&3x", "password123", "Sh0rt!A", "C0rrect#Horse"],
    answer: "2",
  },
  "cyber-005": {
    value: {
      data: [
        [10, 20, 30],
        [40, 55, 60],
      ],
      rowSums: [60, 150],
      colSums: [50, 70, 90],
    },
    answer: "2 2",
  },
  "ai-001": { value: { predicted: "SHHSH", actual: "SHSSH" }, answer: "4" },
  "ai-002": { value: [900, 750, 640, 655, 640, 700], answer: "3" },
  "ai-003": {
    value: { patience: 2, losses: [900, 800, 820, 790, 795, 800, 780] },
    answer: "6",
  },
  "ai-004": { value: "the cat saw the dog and the cat ran", answer: "4" },
  "ai-005": {
    value: {
      kernel: [
        [1, 0, 1],
        [0, 2, 0],
        [1, 0, 1],
      ],
      image: [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 8, 7, 6],
      ],
    },
    answer: "34",
  },
  "basketball-001": { value: ["X", "2", "3", "1", "X", "2"], answer: "8" },
  "basketball-002": { value: [12, 9, 10, 3, 15], answer: "3" },
  "basketball-003": { value: ["H 2", "H 3", "A 2", "A 3", "A 3"], answer: "5" },
  "basketball-004": { value: ["H 2", "H 3", "A 2", "A 3", "A 3"], answer: "8" },
  "basketball-005": {
    value: [
      [10, 20, 5, 8],
      [12, 3, 30, 9],
      [7, 9, 1, 22],
    ],
    answer: "2 4",
  },
  "football-001": { value: "WWDLW", answer: "10" },
  "football-002": { value: ["2-1", "0-3", "1-1", "4-0"], answer: "2" },
  "football-003": { value: "WDLWWDWLD", answer: "4" },
  "football-004": {
    value: [
      "Porto 2-1 Braga",
      "Lisboa 1-1 Porto",
      "Braga 3-0 Lisboa",
      "Lisboa 2-0 Braga",
    ],
    answer: "Porto",
  },
  "football-005": {
    value: [
      [0, 2, 1],
      [1, 0, 3],
      [1, 0, 0],
    ],
    answer: "1",
  },
  "music-001": { value: [200, 185, 3600], answer: "1:06:25" },
  "music-002": {
    value: [100, 32767, 32768, -32768, -32769, -40000],
    answer: "3",
  },
  "music-003": {
    value: { shift: 2, melody: ["C", "E", "G", "A#", "B"] },
    answer: "D F# A C C#",
  },
  "music-004": {
    value: { window: 3, plays: [1, 2, 1, 3, 4, 2, 4] },
    answer: "2",
  },
  "music-005": {
    value: [
      [1, 1, 0, 1, 1, 1],
      [0, 1, 1, 1, 0, 0],
      [1, 0, 0, 1, 0, 1],
    ],
    answer: "6 4",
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
      "ai",
      "basketball",
      "cars",
      "cyber",
      "f1",
      "football",
      "medicine",
      "mobility",
      "music",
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
        else expect(answer, d.metadata.id).toMatch(/^\S+( \S+)*$/);
      }
  });
});
