import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const n = rng.nextInt(600, 900);
  const short = rng.nextInt(3, 8);
  const long = rng.nextInt(15, 30);
  let price = rng.nextInt(80, 120);
  const prices: number[] = [];
  for (let i = 0; i < n; i++) {
    price = Math.max(10, price + rng.nextInt(-6, 6));
    prices.push(price);
  }
  const lines = [`${short} ${long}`, String(n), prices.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
