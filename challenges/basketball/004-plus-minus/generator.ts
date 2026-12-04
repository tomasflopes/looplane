import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const onCourt = [1, 2, 3, 4, 5];
  // Players 11 and 12 rarely come in, and sometimes not at all.
  const bench = [6, 7, 8, 9, 10, 11, 12];
  const events: string[] = [];
  for (let i = rng.nextInt(300, 500); i > 0; i--) {
    if (rng.boolean(0.2)) {
      const out = rng.nextInt(0, 4);
      let b = rng.nextInt(0, bench.length - 1);
      if (bench[b] >= 11 && rng.boolean(0.8))
        b = rng.nextInt(0, bench.length - 1);
      events.push(`SUB ${bench[b]} ${onCourt[out]}`);
      [onCourt[out], bench[b]] = [bench[b], onCourt[out]];
    } else {
      events.push(
        `${rng.boolean(0.5) ? "H" : "A"} ${rng.pick([1, 2, 2, 2, 3, 3])}`,
      );
    }
  }
  return {
    value: events,
    display: `1 2 3 4 5\n${events.length}\n${events.join("\n")}`,
  };
}
