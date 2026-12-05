import type { DeterministicRng } from "@/lib/rng";

const pad = (n: number) => String(n).padStart(2, "0");
export const clock = (s: number) =>
  `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(400, 600);
  const times = Array.from({ length: n }, () => rng.nextInt(0, 300000)).sort(
    (a, b) => a - b,
  );
  const lines = [String(n), times.map(clock).join(" ")];
  return { value: lines, display: lines.join("\n") };
}
