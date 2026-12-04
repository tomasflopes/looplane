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
    let word = vocabulary[Math.floor(vocabulary.length * u * u)];
    if (rng.boolean(0.04)) word = word.toUpperCase();
    else if (rng.boolean(0.15)) word = word[0].toUpperCase() + word.slice(1);
    if (rng.boolean(0.03)) word = `"${word}"`;
    if (rng.boolean(0.12)) word += rng.pick([",", ".", "!", "?", ";", ":"]);
    return word;
  });
  const text = words.join(" ");
  return { value: text, display: text };
}
