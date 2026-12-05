import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const types = rng.nextInt(8, 12);
  const stacks = Array.from({ length: types }, () => rng.nextInt(4, 64));
  const n = rng.nextInt(300, 500);
  const events = Array.from(
    { length: n },
    () =>
      `${rng.boolean(0.65) ? "+" : "-"} ${rng.nextInt(1, types)} ${rng.nextInt(1, 40)}`,
  );
  const lines = [String(types), stacks.join(" "), String(n), ...events];
  return { value: lines, display: lines.join("\n") };
}
