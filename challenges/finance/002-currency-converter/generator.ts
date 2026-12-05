import type { DeterministicRng } from "@/lib/rng";

const money = (cents: number) =>
  `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;

export function generate(rng: DeterministicRng) {
  const rateTenThousandths = rng.nextInt(5000, 20000);
  const rate = `${Math.floor(rateTenThousandths / 10000)}.${String(rateTenThousandths % 10000).padStart(4, "0")}`;
  const n = rng.nextInt(300, 500);
  const amounts = Array.from({ length: n }, () =>
    money(rng.nextInt(1, 500000)),
  );
  const lines = [rate, String(n), amounts.join(" ")];
  return { value: lines, display: lines.join("\n") };
}
