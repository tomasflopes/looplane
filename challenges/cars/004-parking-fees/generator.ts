import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const clock = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function generate(rng: DeterministicRng) {
  const lines = Array.from({ length: rng.nextInt(300, 500) }, () => {
    const plate = `${characters(rng, 2, "ABCDEFGHJKLMNPRSTVXZ")}-${characters(rng, 2, "0123456789")}-${characters(rng, 2, "ABCDEFGHJKLMNPRSTVXZ")}`;
    const entry = rng.nextInt(360, 1200);
    const stay = rng.boolean(0.2) ? rng.nextInt(1, 40) : rng.nextInt(1, 800);
    return `${plate} ${clock(entry)} ${clock(Math.min(1439, entry + stay))}`;
  });
  return { value: lines, display: `${lines.length}\n${lines.join("\n")}` };
}
