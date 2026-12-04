import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const window = rng.nextInt(5, 15);
  const songs = rng.nextInt(40, 80);
  const plays = Array.from({ length: rng.nextInt(600, 900) }, () =>
    rng.nextInt(1, songs),
  );
  return {
    value: { window, plays },
    display: `${window}\n${plays.length}\n${plays.join(" ")}`,
  };
}
