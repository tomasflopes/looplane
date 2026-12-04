import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXZ";
const DIGITS = "0123456789";
const VALID = ["LDD", "DLD", "DDL", "LDL"];
const INVALID = ["LLD", "DLL", "DDD", "LLL"];

export function generate(rng: DeterministicRng) {
  const plates = Array.from({ length: rng.nextInt(400, 700) }, () => {
    const pattern = rng.boolean(0.75) ? rng.pick(VALID) : rng.pick(INVALID);
    const pairs = [...pattern].map((kind) =>
      characters(rng, 2, kind === "L" ? UPPER : DIGITS),
    );
    let plate = pairs.join("-");
    if (rng.boolean(0.06)) plate = plate.toLowerCase();
    else if (rng.boolean(0.04)) plate = pairs.join("");
    else if (rng.boolean(0.03)) plate = pairs.join("-").slice(0, 7);
    return plate;
  });
  return { value: plates, display: `${plates.length}\n${plates.join("\n")}` };
}
