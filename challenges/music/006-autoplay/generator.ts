import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const songs = rng.nextInt(300, 600);
  // Each song names the song autoplay picks after it.
  const next = Array.from({ length: songs }, () => rng.nextInt(1, songs));
  const seconds = Array.from({ length: songs }, () => rng.nextInt(90, 420));
  const start = rng.nextInt(1, songs);
  const plays = rng.nextInt(100_000_000_000_000, 1_000_000_000_000_000);
  const lines = next.map((n, i) => `${n} ${seconds[i]}`);
  return {
    value: { start, plays: String(plays), songs: lines },
    display: `${songs} ${start} ${plays}\n${lines.join("\n")}`,
  };
}
