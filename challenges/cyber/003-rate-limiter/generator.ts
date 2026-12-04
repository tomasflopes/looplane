import type { DeterministicRng } from "@/lib/rng";

const clock = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

export function generate(rng: DeterministicRng) {
  const limit = rng.nextInt(3, 8);
  const times: number[] = [];
  let t = rng.nextInt(8, 20) * 3600;
  for (let i = rng.nextInt(600, 900); i > 0; i--) {
    t += rng.boolean(0.3) ? rng.nextInt(0, 2) : rng.nextInt(3, 25);
    times.push(t);
  }
  return {
    value: { limit, times: times.map(clock) },
    display: `${limit}\n${times.length}\n${times.map(clock).join("\n")}`,
  };
}
