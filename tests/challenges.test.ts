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
  "cars-007": {
    value: [
      "8",
      "AB-12-CD",
      "PA-12-TO",
      "BO-34-LA",
      "AA-56-TO",
      "PE-78-OO",
      "KW-12-34",
      "12-34-WX",
      "KY-90-WA",
    ],
    answer: "4",
  },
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
  "space-001": { value: ["5", "12 40 7 40 19"], answer: "40 2" },
  "space-002": {
    value: ["4", "00:00:10 00:01:00 00:01:30 00:05:00"],
    answer: "210 00:01:30",
  },
  "space-003": {
    value: [
      "11",
      "1 4",
      "3 5",
      "0 6",
      "5 7",
      "3 9",
      "5 9",
      "6 10",
      "8 11",
      "8 12",
      "2 14",
      "12 16",
    ],
    answer: "4 16",
  },
  "space-004": { value: ["100", "5", "70 50 80 30 20"], answer: "3" },
  "space-005": {
    value: [
      "3 4",
      "1 2 3 4",
      "5 6 7 8",
      "9 10 11 12",
      "2",
      "1 1 2 2",
      "2 2 3 4",
    ],
    answer: "68 54",
  },
  "space-006": { value: ["1", "30 2 3 5"], answer: "22 1" },
  "gaming-001": { value: ["CCURE"], answer: "127" },
  "gaming-002": {
    value: ["7", "D 30", "D 50", "H 10", "D 40", "D 80", "H 50", "D 10"],
    answer: "1 60",
  },
  "gaming-003": {
    value: ["5", "Ana 50", "Bruno 70", "Ana 30", "Cleo 80", "Bruno 20"],
    answer: "Bruno 90 3",
  },
  "gaming-004": {
    value: [
      "3",
      "16 64 8",
      "5",
      "+ 1 20",
      "+ 2 64",
      "+ 3 9",
      "- 1 10",
      "- 3 100",
    ],
    answer: "5 2",
  },
  "gaming-005": { value: ["3 3", "0 5 -1", "2 -1 7", "3 4 1"], answer: "10" },
  "gaming-006": { value: ["2 3", "3", "20 21 4"], answer: "5 3" },
  "finance-001": { value: ["4", "1250 -300 -450 2000"], answer: "2500" },
  "finance-002": { value: ["1.0875", "3", "10.00 2.50 0.01"], answer: "13.61" },
  "finance-003": {
    value: ["10000", "5", "-4000 -7000 2000 -1000 100"],
    answer: "2 -900",
  },
  "finance-004": {
    value: ["2 3", "9", "10 10 10 12 14 9 8 15 16"],
    answer: "2 4",
  },
  "finance-005": {
    value: ["3 5", "10 12 9 15 11", "20 18 17 21 25", "8 7 6 5 4"],
    answer: "2 8 4",
  },
  "finance-006": { value: ["2", "100 10 3", "50 5 4"], answer: "560" },
  "biology-001": { value: ["ACGTTA"], answer: "2 1 1 2" },
  "biology-002": { value: ["ATGC"], answer: "GCAT" },
  "biology-003": { value: ["GAATTC", "GAATTCGAATTC"], answer: "2 1" },
  "biology-004": { value: ["ACGTACGT", "ACGAACTT"], answer: "2 0 3" },
  "biology-005": {
    value: ["3 4", "10 2 4 4", "3 9 9 3", "5 5 1 20"],
    answer: "3 2 1",
  },
  "biology-006": {
    value: ["GATTACA", "3", "1 7", "2 14", "1 1000000000000000000"],
    answer: "285714285714285715 3",
  },
  "mobility-007": {
    value: ["3", "09:00 09:10", "09:05 09:30", "09:10 09:20"],
    answer: "2",
  },
  "mobility-008": {
    value: ["4", "08:00 09:00", "08:30 09:30", "09:00 10:00", "09:15 09:45"],
    answer: "3 2",
  },
};

/** The other worked examples in each problem statement. */
const moreExamples: Record<string, { value: unknown; answer: string }[]> = {
  "ai-002": [
    {
      value: ["0.500 0.40", "0.450 0.40", "0.450 0.40", "0.300 0.41"],
      answer: "2",
    },
  ],
  "ai-003": [
    {
      value: {
        patience: 3,
        minDelta: "0.000",
        losses: ["0.500", "0.400", "0.400", "0.390", "0.395", "0.392", "0.391"],
      },
      answer: "7 4",
    },
    {
      value: {
        patience: 5,
        minDelta: "0.010",
        losses: ["0.900", "0.800", "0.700"],
      },
      answer: "3 3",
    },
  ],
  "ai-004": [{ value: '"Hello," said Bob. HELLO bob!', answer: "1 3" }],
  "ai-005": [
    {
      value: {
        kernel: [
          [0, 0, 0],
          [0, 1, 0],
          [0, 0, 0],
        ],
        image: [
          [1, 2, 3, 4],
          [5, 6, 7, 8],
          [9, 1, 2, 3],
          [4, 5, 6, 7],
        ],
      },
      answer: "7 0",
    },
    {
      value: {
        kernel: [
          [0, 0, 0],
          [0, -1, 0],
          [0, 0, 0],
        ],
        image: [
          [1, 2, 3, 4],
          [5, 6, 7, 8],
          [9, 1, 2, 3],
          [4, 5, 6, 7],
        ],
      },
      answer: "0 1",
    },
  ],
  "ai-006": [
    { value: { gpus: 3, files: [10, 1, 1, 1, 10, 10] }, answer: "12" },
  ],
  "basketball-002": [
    {
      value: [
        "10 10 0 0 0",
        "9 10 10 0 0",
        "0 0 0 10 10",
        "10 10 10 10 10",
        "9 9 9 9 9",
      ],
      answer: "4 1",
    },
  ],
  "basketball-003": [
    {
      value: ["1 12:00 A 2", "1 06:00 H 3", "3 00:00 A 1", "4 12:00 H 2"],
      answer: "2520 1",
    },
  ],
  "basketball-004": [
    {
      value: ["SUB 12 5", "A 3", "SUB 5 1", "H 2", "SUB 1 12", "A 1"],
      answer: "5 1 1 -4",
    },
  ],
  "basketball-005": [
    {
      value: {
        minGames: 2,
        grid: [
          [30, -1, 30, 10],
          [25, 25, -1, -1],
          [-1, -1, -1, 50],
        ],
      },
      answer: "2 4 2",
    },
  ],
  "basketball-006": [{ value: [1, 2, 6], answer: "27" }],
  "cars-002": [
    {
      value: [
        "XZ-34-91",
        "XZ-34-9",
        "X1-34-91",
        "07-88-LM",
        "07-88-lm",
        "0788LM",
        "AB-12-CD",
      ],
      answer: "4",
    },
  ],
  "cars-003": [
    {
      value: { length: 300, range: 100, stations: [250, 50, 100, 200, 150] },
      answer: "2",
    },
    { value: { length: 400, range: 150, stations: [100, 300] }, answer: "-1" },
  ],
  "cars-004": [
    {
      value: [
        "AA-11-BB 10:00 10:30",
        "BB-22-CC 10:00 11:00",
        "CC-33-DD 10:00 11:01",
        "DD-44-EE 06:00 14:00",
      ],
      answer: "1650",
    },
  ],
  "cars-005": [
    {
      value: {
        grid: [
          [1, 0, 0, 0],
          [0, 0, 1, 0],
        ],
        vans: [3, 2, 2, 1, 1],
      },
      answer: "2 2 4",
    },
  ],
  "cars-006": [{ value: ["9", "10", "20", "53"], answer: "74" }],
  "cars-007": [
    {
      value: [
        "7",
        "ab-12-cd",
        "AB-CD-12",
        "12-AK-34",
        "45-67-XZ",
        "EI-90-UA",
        "IU-22-EE",
        "MO-05-RE",
      ],
      answer: "5",
    },
  ],
  "cyber-002": [
    {
      value: { key: "LEMON", cipher: "LXFOPV EF RNHR" },
      answer: "ATTACK AT DAWN",
    },
  ],
  "cyber-003": [
    {
      value: {
        limit: 3,
        times: [
          "12:00:00",
          "12:00:00",
          "12:00:00",
          "12:00:00",
          "12:00:30",
          "12:01:00",
          "12:01:00",
        ],
      },
      answer: "2",
    },
  ],
  "cyber-004": [
    {
      value: {
        limit: 2,
        window: 30,
        lines: [
          "09:00:00 1 FAIL",
          "09:00:10 2 FAIL",
          "09:00:30 1 FAIL",
          "09:00:35 2 FAIL",
          "09:00:40 1 FAIL",
        ],
      },
      answer: "2 09:00:35",
    },
    {
      value: {
        limit: 2,
        window: 10,
        lines: ["09:00:00 1 FAIL", "09:00:10 1 FAIL", "09:00:20 1 OK"],
      },
      answer: "0 --:--:--",
    },
  ],
  "cyber-005": [
    {
      value: {
        data: [
          [200, 110],
          [50, 60],
        ],
        rowSums: [44, 110],
        colSums: [250, 160],
      },
      answer: "1 2 64",
    },
  ],
  "cyber-006": [
    { value: { modulus: 10, exponent: "13", messages: [3, 4] }, answer: "7" },
  ],
  "f1-002": [{ value: ["DNF", "11F", "5F", "10", "1"], answer: "37" }],
  "f1-003": [
    {
      value: [
        [31000, 30000, 29000],
        [30500, 30500, 28500],
        [30000, 29000, 30000],
        [29000, 31000, 29000],
      ],
      answer: "3 8",
    },
  ],
  "f1-004": [
    {
      value: {
        stint: 3,
        laps: [
          "88000",
          "P",
          "86000",
          "87000",
          "P",
          "85000",
          "86000",
          "84000",
          "90000",
        ],
      },
      answer: "255000",
    },
  ],
  "f1-005": [
    {
      value: [
        [80000, 80000, 80000],
        [81000, 79000, 80500],
        [79500, 81000, 80000],
      ],
      answer: "1 1",
    },
  ],
  "f1-006": [
    {
      value: { first: 50, duration: "500", laps: [100, 150] },
      answer: "4 100",
    },
    { value: { first: 300, duration: "250", laps: [100] }, answer: "0 250" },
  ],
  "football-002": [{ value: ["A3-1", "A1-1", "H0-0", "H4-0"], answer: "2 2" }],
  "football-003": [{ value: "LLLLLLLLLL-WWW", answer: "9 0" }],
  "football-004": [
    {
      value: {
        teams: ["Gaia", "Faro", "Elvas"],
        matches: [
          "Faro 1-1 Gaia",
          "Elvas 0-2 Faro",
          "Gaia 3-1 Elvas",
          "Gaia 0-0 Faro",
        ],
      },
      answer: "Gaia Elvas",
    },
  ],
  "football-005": [
    {
      value: [
        [0, 2, 1],
        [2, 0, 0],
        [1, 3, 0],
      ],
      answer: "3 4 1",
    },
  ],
  "football-006": [{ value: ["0-0", "3-3", "3-0", "1-3"], answer: "2 5" }],
  "medicine-002": [
    { value: [380, 379, 385, 390, 370, 380, 380, 380, 380], answer: "3 4" },
  ],
  "medicine-003": [
    {
      value: {
        stock: [5, 0, 0, 0, 0, 0, 0, 3],
        requests: ["AB+ 4", "O+ 3", "A- 3"],
      },
      answer: "2 1",
    },
  ],
  "medicine-004": [
    { value: "TTATGTAGATGCCC", answer: "2 ATG" },
    { value: "ATGCTAAGGTGA", answer: "4 AGG" },
  ],
  "medicine-005": [
    {
      value: {
        threshold: 4,
        grid: [
          [4, 4, 0],
          [0, 9, 0],
          [4, 0, 5],
        ],
      },
      answer: "1 5",
    },
  ],
  "medicine-006": [
    {
      value: { duration: "60", patients: ["6 4", "20 30", "5 7"] },
      answer: "7 1",
    },
  ],
  "mobility-002": [
    {
      value: {
        capacity: 5,
        stops: [
          [3, 0],
          [4, 1],
          [0, 3],
          [6, 2],
          [2, 4],
        ],
      },
      answer: "2",
    },
  ],
  "mobility-003": [
    {
      value: {
        capacity: 3,
        buses: ["09:00", "09:15"],
        passengers: ["08:40", "08:50", "08:55", "08:58", "09:00", "09:20"],
      },
      answer: "67 1",
    },
  ],
  "mobility-004": [
    {
      value: {
        length: 60,
        lights: [
          [10, 5, 5, 0],
          [30, 10, 10, 3],
        ],
      },
      answer: "67",
    },
  ],
  "mobility-005": [
    {
      value: {
        size: 2,
        grid: [
          [5, 1, 5],
          [1, 5, 1],
          [-1, 1, 5],
        ],
      },
      answer: "12 1 1",
    },
  ],
  "mobility-006": [
    {
      value: { minute: "30", lines: ["5 0 20", "4 2 100", "6 0 30"] },
      answer: "2 19",
    },
  ],
  "music-002": [
    { value: { limit: 50, samples: [-50, 50, 49, -60, 0, 70] }, answer: "3 2" },
  ],
  "music-003": [{ value: { shift: 14, notes: "B E Ab" }, answer: "C# F# A#" }],
  "music-004": [
    { value: { library: 4, plays: [2, 2, 3, 4, 1, 3, 2] }, answer: "3 4" },
  ],
  "music-005": [
    {
      value: [
        [2, 2, 2],
        [1, 1, 1],
        [0, 1, 2],
      ],
      answer: "6 3 2",
    },
  ],
  "music-006": [
    {
      value: { start: 3, plays: "7", songs: ["1 60", "3 90", "2 120"] },
      answer: "3 750",
    },
    {
      value: { start: 1, plays: "2", songs: ["2 100", "3 200", "3 50"] },
      answer: "2 300",
    },
  ],
  "space-002": [
    { value: ["3", "01:00:00 01:00:00 02:30:15"], answer: "5415 01:00:00" },
    { value: ["3", "00:00:00 00:00:20 00:00:40"], answer: "20 00:00:00" },
  ],
  "space-003": [{ value: ["3", "0 10", "0 5", "5 10"], answer: "2 10" }],
  "space-004": [
    { value: ["10", "4", "6 6 6 6"], answer: "4" },
    { value: ["10", "5", "5 5 5 5 5"], answer: "3" },
  ],
  "space-005": [
    {
      value: ["2 2", "3 0", "0 4", "3", "1 1 2 2", "1 2 1 2", "2 2 2 2"],
      answer: "11 7",
    },
  ],
  "space-006": [
    { value: ["2", "30 2 3 5", "10 4 6 10"], answer: "26 1" },
    { value: ["1", "1000000000000000000 1 1 1"], answer: "49 49" },
  ],
  "gaming-002": [
    { value: ["4", "H 20", "D 100", "D 99", "H 5"], answer: "1 6" },
  ],
  "gaming-003": [
    { value: ["2", "Zed 10", "Amy 10"], answer: "Amy 10 2" },
    { value: ["4", "Rui 5", "Rui 5", "Sara 6", "Sara 3"], answer: "Rui 10 2" },
  ],
  "gaming-004": [
    { value: ["1", "10", "3", "+ 1 5", "+ 1 6", "- 1 2"], answer: "2 1" },
  ],
  "gaming-005": [
    { value: ["2 2", "0 -1", "-1 0"], answer: "-1" },
    { value: ["2 3", "1 2 3", "4 5 6"], answer: "16" },
  ],
  "gaming-006": [{ value: ["1 0", "2", "100 1"], answer: "14 13" }],
  "finance-002": [{ value: ["0.9000", "2", "1.05 3.30"], answer: "3.92" }],
  "finance-003": [{ value: ["0", "2", "-100 -50"], answer: "2 -1150" }],
  "finance-004": [
    { value: ["1 2", "3", "5 6 4"], answer: "0 0" },
    { value: ["1 2", "5", "5 4 6 3 7"], answer: "2 3" },
  ],
  "finance-005": [{ value: ["2 3", "5 5 5", "1 2 3"], answer: "2 2 3" }],
  "finance-006": [
    { value: ["1", "5 0 4"], answer: "20" },
    { value: ["1", "1 0 1000000000000000000"], answer: "49" },
  ],
  "biology-002": [
    { value: ["AACCG"], answer: "CGGTT" },
    { value: ["GATTACA"], answer: "TGTAATC" },
  ],
  "biology-003": [
    { value: ["AA", "AAAA"], answer: "3 1" },
    { value: ["GG", "ACGT"], answer: "0 0" },
  ],
  "biology-004": [{ value: ["AAGG", "GACA"], answer: "3 2 1" }],
  "biology-005": [{ value: ["2 2", "1 1", "1 1"], answer: "1 1 0" }],
  "biology-006": [{ value: ["GC", "3", "1 3", "4 4", "2 5"], answer: "4 3" }],
  "mobility-007": [
    { value: ["2", "08:00 08:30", "08:30 09:00"], answer: "1" },
    { value: ["3", "10:00 10:15", "10:00 10:15", "10:00 10:15"], answer: "3" },
  ],
  "mobility-008": [
    { value: ["2", "10:00 10:30", "11:00 11:20"], answer: "1 2" },
  ],
};

describe("challenge catalogue", () => {
  it("has six challenges in every theme (seven in cars, eight in mobility): an advanced matrix one at level 5 and a brute-force trap at level 6", async () => {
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
      "biology",
      "cars",
      "cyber",
      "f1",
      "finance",
      "football",
      "gaming",
      "medicine",
      "mobility",
      "music",
      "space",
    ]);
    for (const [theme, list] of byTheme) {
      // Bonus levels after the main six: Plate Check II in cars, trains and
      // airports in mobility.
      const bonus: Record<string, number> = { cars: 1, mobility: 2 };
      expect(list).toHaveLength(6 + (bonus[theme] ?? 0));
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

  it("solves the other worked examples in every problem statement", async () => {
    const definitions = await loadChallenges(true);
    const ids = definitions.map((d) => d.metadata.id);
    for (const id of Object.keys(moreExamples)) expect(ids).toContain(id);
    for (const d of definitions)
      for (const example of moreExamples[d.metadata.id] ?? []) {
        expect(d.solve(example.value), d.metadata.id).toBe(example.answer);
        expect(d.problem, d.metadata.id).toContain(`\`${example.answer}\``);
      }
  });

  it("links to a definition in every problem statement", async () => {
    for (const d of await loadChallenges(true)) {
      const links = [...d.problem.matchAll(/\]\(([^)\s]*)\)/g)].map(
        (m) => m[1],
      );
      expect(links.length, d.metadata.id).toBeGreaterThan(0);
      for (const link of links)
        expect(link, d.metadata.id).toMatch(/^https:\/\/[^\s()]+$/);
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
