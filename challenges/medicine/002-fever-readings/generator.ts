import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(500, 800);
  // Temperatures in tenths of a degree, so 378 is 37.8 °C.
  const tenths = Array.from({ length: count }, () => rng.nextInt(355, 405));
  const shown = tenths.map((t) => `${Math.floor(t / 10)}.${t % 10}`);
  return { value: tenths, display: `${count}\n${shown.join(" ")}` };
}
