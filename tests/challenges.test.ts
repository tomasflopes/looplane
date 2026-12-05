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
  "ai-001": { value: { predicted: "SHHSH", actual: "SHSSH" }, answer: "4" },
  "ai-002": {
    value: [
      "0.950 0.91",
      "0.700 0.62",
      "0.640 0.58",
      "0.610 0.58",
      "0.590 0.60",
      "0.610 0.58",
    ],
    answer: "4",
  },
  "ai-003": {
    value: {
      patience: 2,
      minDelta: "0.010",
      losses: ["0.900", "0.850", "0.845", "0.830", "0.835", "0.825", "0.821"],
    },
    answer: "6 4",
  },
  "ai-004": { value: "The cat saw the dog. A dog, a CAT? No!", answer: "2 6" },
  "ai-005": {
    value: {
      kernel: [
        [1, 0, -1],
        [1, 0, -1],
        [1, 0, -1],
      ],
      image: [
        [9, 9, 0, 0, 5, 5],
        [9, 9, 0, 0, 5, 5],
        [9, 9, 0, 0, 5, 5],
        [1, 2, 3, 4, 5, 6],
        [0, 0, 0, 9, 9, 9],
      ],
    },
    answer: "27 1",
  },
  "ai-006": { value: { gpus: 2, files: [7, 2, 5, 10, 8] }, answer: "18" },
  "basketball-001": { value: ["X", "2", "3", "1", "X", "2"], answer: "8" },
  "basketball-002": {
    value: [
      "25 10 3 1 0",
      "12 11 10 0 1",
      "9 15 12 2 1",
      "30 4 9 1 1",
      "10 10 10 10 0",
    ],
    answer: "4 2",
  },
  "basketball-003": {
    value: [
      "1 11:30 H 2",
      "1 10:00 A 3",
      "1 05:00 H 1",
      "2 11:00 H 2",
      "4 00:30 A 2",
    ],
    answer: "2160 2",
  },
  "basketball-004": {
    value: ["H 2", "A 3", "SUB 6 1", "H 3", "A 2", "SUB 1 2", "H 2"],
    answer: "6 3 2 0",
  },
  "basketball-005": {
    value: {
      minGames: 3,
      grid: [
        [20, -1, 22, 25],
        [-1, 40, -1, -1],
        [10, 12, 30, 21],
      ],
    },
    answer: "1 2 3",
  },
  "basketball-006": { value: [3, 4, 5], answer: "24" },
  "cars-001": {
    value: { limit: 50, speeds: [48, 52, 50, 61, 35, 51] },
    answer: "3",
  },
  "cars-002": {
    value: [
      "AB-12-34",
      "12-AB-34",
      "AB-CD-12",
      "12-34-56",
      "ab-12-cd",
      "AB-12-CD",
    ],
    answer: "3",
  },
  "cars-003": {
    value: { length: 500, range: 200, stations: [340, 90, 420, 180, 250] },
    answer: "2",
  },
  "cars-004": {
    value: [
      "AB-12-CD 08:00 08:25",
      "12-AB-34 08:00 08:31",
      "AB-34-56 09:15 11:16",
      "11-22-ZZ 07:00 19:30",
    ],
    answer: "1800",
  },
  "cars-005": {
    value: {
      grid: [
        [0, 0, 1, 0, 0],
        [0, 0, 0, 0, 1],
      ],
      vans: [2, 3, 2, 2, 1],
    },
    answer: "1 2 4",
  },
  "cars-006": { value: ["3", "5", "15", "39", "100"], answer: "136" },
  "cyber-001": {
    value: [200, 401, 404, 403, 200, 500, 401, 302],
    answer: "3",
  },
  "cyber-002": {
    value: { key: "KEY", cipher: "RIJVS UYVJN" },
    answer: "HELLO WORLD",
  },
  "cyber-003": {
    value: {
      limit: 2,
      times: [
        "10:00:00",
        "10:00:10",
        "10:00:20",
        "10:00:59",
        "10:01:00",
        "10:01:05",
      ],
    },
    answer: "3",
  },
  "cyber-004": {
    value: {
      limit: 3,
      window: 60,
      lines: [
        "10:00:00 4 FAIL",
        "10:00:20 7 FAIL",
        "10:00:30 4 FAIL",
        "10:00:40 4 OK",
        "10:00:55 4 FAIL",
        "10:01:10 7 FAIL",
        "10:02:00 7 FAIL",
      ],
    },
    answer: "1 10:00:55",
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
    answer: "2 2 32",
  },
  "f1-001": { value: [92031, 88412, 95120, 90007, 91555], answer: "88412" },
  "f1-002": { value: ["1F", "3", "DNF", "12F", "10F", "2"], answer: "61" },
  "f1-003": {
    value: [
      [30000, 35000, 25000],
      [29900, 35100, 25000],
      [30100, 34800, 25100],
      [29950, 34900, 24800],
    ],
    answer: "2 6",
  },
  "f1-004": {
    value: {
      stint: 2,
      laps: ["90000", "85000", "P", "84000", "86000", "83000", "P", "99000"],
    },
    answer: "169000",
  },
  "f1-005": {
    value: [
      [85000, 84000, 86000, 85500],
      [84500, 84200, 85000, 85600],
      [86000, 82000, 84800, 85400],
    ],
    answer: "1 3",
  },
  "f1-006": {
    value: { first: 100, duration: "1000", laps: [90, 80, 95] },
    answer: "11 15",
  },
  "cyber-006": {
    value: { modulus: 33, exponent: "7", messages: [2, 5, 10] },
    answer: "53",
  },
  "football-001": { value: "WWDLW", answer: "10" },
  "football-002": {
    value: ["H2-1", "A0-3", "H1-1", "A2-0", "H0-2"],
    answer: "0 3",
  },
  "football-003": { value: "WWWDL-LWDWL-DWWW", answer: "17 15" },
  "football-004": {
    value: {
      teams: ["Douro", "Braga", "Avila", "Cadiz"],
      matches: [
        "Braga 2-1 Avila",
        "Avila 2-1 Cadiz",
        "Douro 2-3 Avila",
        "Braga 0-1 Cadiz",
        "Douro 1-0 Braga",
        "Cadiz 0-1 Douro",
      ],
    },
    answer: "Avila Cadiz",
  },
  "football-005": {
    value: [
      [0, 1, 0, 1],
      [1, 0, 0, 2],
      [0, 1, 0, 1],
      [1, 3, 1, 0],
    ],
    answer: "4 5 2",
  },
  "football-006": { value: ["2-1", "1-2", "3-1", "2-2"], answer: "3 3" },
  "medicine-001": { value: [72, 58, 100, 101, 60, 45], answer: "3" },
  "medicine-002": {
    value: [368, 380, 384, 379, 391, 382, 380, 370],
    answer: "2 3",
  },
  "medicine-003": {
    value: {
      stock: [3, 4, 2, 5, 1, 1, 0, 2],
      requests: ["A+ 6", "B- 3", "AB+ 10", "O- 2"],
    },
    answer: "2 1",
  },
  "medicine-004": { value: "CCATGAAAGGGAAATAGCC", answer: "5 AAA" },
  "medicine-005": {
    value: {
      threshold: 5,
      grid: [
        [5, 2, 3, 3],
        [1, 7, 1, 8],
        [0, 2, 6, 7],
      ],
    },
    answer: "2 4",
  },
  "medicine-006": {
    value: { duration: "100", patients: ["4 6", "5 10", "7 9"] },
    answer: "19 2",
  },
  "mobility-001": { value: [3, 7, 2, 5], answer: "17" },
  "mobility-002": {
    value: {
      capacity: 10,
      stops: [
        [6, 0],
        [7, 2],
        [3, 5],
        [5, 0],
      ],
    },
    answer: "4",
  },
  "mobility-003": {
    value: {
      capacity: 2,
      buses: ["08:00", "08:10", "08:20"],
      passengers: ["07:55", "07:58", "07:59", "08:05", "08:21"],
    },
    answer: "23 1",
  },
  "mobility-004": {
    value: {
      length: 100,
      lights: [
        [20, 10, 20, 0],
        [50, 15, 15, 5],
        [80, 5, 25, 10],
      ],
    },
    answer: "130",
  },
  "mobility-005": {
    value: {
      size: 2,
      grid: [
        [1, 5, 2, 0],
        [3, 9, -1, 4],
        [2, 2, 8, 5],
      ],
    },
    answer: "18 1 1",
  },
  "mobility-006": {
    value: {
      minute: "100",
      lines: ["10 0 1000", "7 2 50", "3 1 500", "25 5 1000"],
    },
    answer: "2 56",
  },
  "music-001": { value: [200, 185, 3600], answer: "1:06:25" },
  "music-002": {
    value: {
      limit: 100,
      samples: [50, 120, -130, 40, 100, 99, -100, -100, -101, 0],
    },
    answer: "3 3",
  },
  "music-003": {
    value: { shift: -3, notes: "C Eb F# Bb A" },
    answer: "A C D# G F#",
  },
  "music-004": {
    value: { library: 5, plays: [1, 2, 3, 1, 4, 5, 2, 3] },
    answer: "3 5",
  },
  "music-005": {
    value: [
      [1, 1, 2, 1, 0, 2],
      [0, 1, 1, 1, 1, 0],
      [2, 2, 0, 1, 0, 0],
    ],
    answer: "7 4 2",
  },
  "music-006": {
    value: {
      start: 1,
      plays: "11",
      songs: ["2 100", "3 200", "4 150", "2 50", "1 300"],
    },
    answer: "2 1500",
  },
};

describe("challenge catalogue", () => {
  it("has six challenges in every theme: an advanced matrix one at level 5 and a brute-force trap at level 6", async () => {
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
      expect(list).toHaveLength(6);
      const matrix = list.find((d) => d.metadata.sequence === 5)!;
      expect(matrix.metadata.difficulty).toBe("advanced");
      expect(matrix.metadata.input.type).toBe("integer-matrix");
      const trap = list.find((d) => d.metadata.sequence === 6)!;
      expect(trap.metadata.difficulty).toBe("advanced");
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
