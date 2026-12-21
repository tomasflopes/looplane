import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const ALL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const OLD = "ABCDEFGHIJLMNOPQRSTUVXZ";
const CONSONANTS = "BCDFGHJKLMNPQRSTVWXYZ";
const VOWELS = "AEIOU";
const DIGITS = "0123456789";

const digits = (rng: DeterministicRng) => characters(rng, 2, DIGITS);

function oldLetters(rng: DeterministicRng) {
  if (!rng.boolean(0.3)) return characters(rng, 2, OLD);
  const pair = [rng.pick([..."KWY"]), rng.pick([...ALL])];
  return (rng.boolean() ? pair : pair.reverse()).join("");
}

function newGroup(rng: DeterministicRng, endsInVowel: boolean) {
  if (endsInVowel && rng.boolean(0.12)) return rng.pick([...VOWELS]).repeat(2);
  const last = endsInVowel ? VOWELS : CONSONANTS;
  return characters(rng, 1) + characters(rng, 1, last);
}

function oldPlate(rng: DeterministicRng) {
  const layout = rng.pick(["LDD", "DDL", "DLD"]);
  return [...layout]
    .map((kind) => (kind === "L" ? oldLetters(rng) : digits(rng)))
    .join("-");
}

function newPlate(rng: DeterministicRng) {
  const bothVowels = rng.boolean(0.45);
  const firstVowel = bothVowels || rng.boolean(0.4);
  const secondVowel = bothVowels || (!firstVowel && rng.boolean(0.4));
  return [
    newGroup(rng, firstVowel),
    digits(rng),
    newGroup(rng, secondVowel),
  ].join("-");
}

function misread(rng: DeterministicRng) {
  const plate = rng.boolean() ? newPlate(rng) : oldPlate(rng);
  const kind = rng.nextInt(0, 4);
  if (kind === 0) return plate.toLowerCase();
  if (kind === 1) return plate.replaceAll("-", "");
  if (kind === 2) return plate.slice(0, 7);
  if (kind === 3) return [digits(rng), digits(rng), digits(rng)].join("-");
  return `${characters(rng, 1)}${characters(rng, 1, DIGITS)}${plate.slice(2)}`;
}

export function generate(rng: DeterministicRng) {
  const plates = Array.from({ length: rng.nextInt(500, 800) }, () => {
    const roll = rng.nextFloat();
    if (roll < 0.1) return misread(rng);
    return roll < 0.45 ? oldPlate(rng) : newPlate(rng);
  });
  const lines = [String(plates.length), ...plates];
  return { value: lines, display: lines.join("\n") };
}
