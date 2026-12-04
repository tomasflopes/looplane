import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(300, 500);
  const lights: number[][] = [];
  let position = 0;
  for (let i = 0; i < count; i++) {
    position += rng.nextInt(10, 60);
    const green = rng.nextInt(10, 40);
    const red = rng.nextInt(10, 40);
    lights.push([position, green, red, rng.nextInt(0, green + red - 1)]);
  }
  const length = position + rng.nextInt(10, 60);
  return {
    value: { length, lights },
    display: `${length}\n${count}\n${lights.map((l) => l.join(" ")).join("\n")}`,
  };
}
