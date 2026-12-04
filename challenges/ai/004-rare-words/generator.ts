import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const SYLLABLES =
  "ba be bi bo bu da de di do du ka ke ki ko ku la le li lo lu ma me mi mo mu na ne ni no nu ra re ri ro ru sa se si so su ta te ti to tu".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  const vocabulary = Array.from(
    { length: 400 },
    () =>
      Array.from({ length: rng.nextInt(2, 3) }, () => rng.pick(SYLLABLES)).join(
        "",
      ) + characters(rng, 1, "nrst"),
  );
  // A few words are very common and most are rare, as in real text.
  const words = Array.from({ length: rng.nextInt(600, 900) }, () => {
    const u = rng.nextFloat();
    return vocabulary[Math.floor(vocabulary.length * u * u)];
  });
  const text = words.join(" ");
  return { value: text, display: text };
}
