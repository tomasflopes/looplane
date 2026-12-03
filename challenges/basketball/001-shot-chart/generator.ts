import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const shots = Array.from({ length: rng.nextInt(500, 800) }, () =>
    rng.pick(["X", "X", "X", "1", "2", "2", "2", "3"]),
  );
  return { value: shots, display: `${shots.length}\n${shots.join(" ")}` };
}
