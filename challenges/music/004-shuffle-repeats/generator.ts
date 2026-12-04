import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const library = rng.nextInt(80, 200);
  const plays = Array.from({ length: rng.nextInt(400, 700) }, () =>
    rng.nextInt(1, library),
  );
  return {
    value: { library, plays },
    display: `${library} ${plays.length}\n${plays.join(" ")}`,
  };
}
