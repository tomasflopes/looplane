import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXZ";
const DIGITS = "0123456789";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(400, 700);
  const plates = Array.from(
    { length: count },
    () =>
      `${characters(rng, 2, LETTERS)}-${characters(rng, 2, DIGITS)}-${characters(rng, 2, LETTERS)}`,
  );
  return { value: plates, display: `${plates.length}\n${plates.join("\n")}` };
}
