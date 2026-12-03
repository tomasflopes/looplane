import type { DeterministicRng } from "@/lib/rng";

const COLOURS = [
  "beige",
  "black",
  "blue",
  "brown",
  "green",
  "grey",
  "orange",
  "purple",
  "red",
  "silver",
  "white",
  "yellow",
];

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(600, 900);
  const cars = Array.from({ length: count }, () => rng.pick(COLOURS));
  return { value: cars, display: `${cars.length}\n${cars.join("\n")}` };
}
