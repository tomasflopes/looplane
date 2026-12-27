import type { DeterministicRng } from "@/lib/rng";

const NAMES = [
  "Ana",
  "Bruno",
  "Cleo",
  "Dino",
  "Eva",
  "Fabio",
  "Gina",
  "Hugo",
  "Iris",
  "Jon",
  "Kira",
  "Leo",
  "Mia",
  "Nuno",
  "Olga",
  "Pablo",
  "Rita",
  "Sam",
  "Tina",
  "Vasco",
];

export function generate(rng: DeterministicRng) {
  const players = NAMES.slice(0, rng.nextInt(10, NAMES.length));
  const n = rng.nextInt(300, 500);
  const rounds = Array.from(
    { length: n },
    () => `${rng.pick(players)} ${rng.nextInt(0, 100)}`,
  );
  return { value: rounds, display: rounds.join("\n") };
}
