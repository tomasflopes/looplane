import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const assets = rng.nextInt(30, 50);
  const days = rng.nextInt(40, 60);
  const grid = Array.from({ length: assets }, () => {
    let price = rng.nextInt(50, 300);
    return Array.from({ length: days }, () => {
      price = Math.max(5, price + rng.nextInt(-20, 20));
      return price;
    });
  });
  const lines = [`${assets} ${days}`, ...grid.map((row) => row.join(" "))];
  return { value: lines, display: lines.join("\n") };
}
