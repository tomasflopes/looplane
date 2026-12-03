import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(500, 800);
  // Drivers get quicker as the tyres and track improve, with plenty of noise.
  const laps = Array.from(
    { length: count },
    (_, i) => 95000 - Math.floor((i * 9000) / count) + rng.nextInt(-2500, 2500),
  );
  return { value: laps, display: `${laps.length}\n${laps.join(" ")}` };
}
