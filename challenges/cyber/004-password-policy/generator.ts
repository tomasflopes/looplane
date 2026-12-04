import type { DeterministicRng } from "@/lib/rng";

const POOLS = [
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "abcdefghijklmnopqrstuvwxyz",
  "0123456789",
  "!@#$%&*",
];

export function generate(rng: DeterministicRng) {
  const passwords = Array.from({ length: rng.nextInt(400, 700) }, () => {
    const length = rng.nextInt(6, 16);
    // Each password leans on a few character kinds, so many miss one.
    const kinds = POOLS.filter(() => rng.boolean(0.75));
    const usable = kinds.length ? kinds : [POOLS[1]];
    return Array.from({ length }, () => rng.pick([...rng.pick(usable)])).join(
      "",
    );
  });
  return {
    value: passwords,
    display: `${passwords.length}\n${passwords.join("\n")}`,
  };
}
