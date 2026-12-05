import type { DeterministicRng } from "@/lib/rng";

const clock = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(300, 400);
  const arrivals = Array.from({ length: n }, () => rng.nextInt(300, 1200)).sort(
    (a, b) => a - b,
  );
  const flights = arrivals.map(
    (arrival) => `${clock(arrival)} ${clock(arrival + rng.nextInt(20, 120))}`,
  );
  const lines = [String(n), ...flights];
  return { value: lines, display: lines.join("\n") };
}
