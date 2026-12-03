import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const length = rng.nextInt(2000, 3000);
  let signal = "";
  let colour = rng.pick(["G", "Y", "R"]);
  while (signal.length < length) {
    const run =
      colour === "Y"
        ? rng.nextInt(1, 4)
        : rng.nextInt(1, colour === "G" ? 45 : 35);
    signal += colour.repeat(run);
    colour = colour === "G" ? "Y" : colour === "Y" ? "R" : rng.pick(["G", "R"]);
  }
  signal = signal.slice(0, length);
  return { value: signal, display: signal };
}
