import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const length = rng.nextInt(600, 900);
  const actual = Array.from({ length }, () => (rng.boolean(0.3) ? "S" : "H"));
  const predicted = actual.map((label) =>
    rng.boolean(0.86) ? label : label === "S" ? "H" : "S",
  );
  return {
    value: { predicted: predicted.join(""), actual: actual.join("") },
    display: `${predicted.join("")}\n${actual.join("")}`,
  };
}
