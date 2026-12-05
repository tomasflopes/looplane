import type { DeterministicRng } from "@/lib/rng";

const clock = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(300, 400);
  const trains = Array.from({ length: n }, () => {
    const arrival = rng.nextInt(300, 1080);
    return `${clock(arrival)} ${clock(arrival + rng.nextInt(2, 40))}`;
  });
  const lines = [String(n), ...trains];
  return { value: lines, display: lines.join("\n") };
}
