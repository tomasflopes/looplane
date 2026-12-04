import type { DeterministicRng } from "@/lib/rng";

const TYPES = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

export function generate(rng: DeterministicRng) {
  const stock = TYPES.map(() => rng.nextInt(20, 80));
  const requests = Array.from(
    { length: rng.nextInt(200, 400) },
    () => `${rng.pick(TYPES)} ${rng.nextInt(1, 6)}`,
  );
  return {
    value: { stock, requests },
    display: `${stock.join(" ")}\n${requests.length}\n${requests.join("\n")}`,
  };
}
