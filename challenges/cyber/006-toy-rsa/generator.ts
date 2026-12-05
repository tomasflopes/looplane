import type { DeterministicRng } from "@/lib/rng";

// A number between 10^17 and 10^18, too big to count up to one by one.
const huge = (rng: DeterministicRng) =>
  BigInt(rng.nextInt(100_000_000, 999_999_999)) * 1_000_000_000n +
  BigInt(rng.nextInt(0, 999_999_999));

const isPrime = (n: number) => {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
const prime = (rng: DeterministicRng) => {
  let p = rng.nextInt(20_000, 40_000);
  while (!isPrime(p)) p++;
  return p;
};

export function generate(rng: DeterministicRng) {
  const modulus = prime(rng) * prime(rng);
  const exponent = huge(rng) | 1n;
  const messages = Array.from({ length: rng.nextInt(300, 400) }, () =>
    rng.nextInt(2, modulus - 1),
  );
  return {
    value: { modulus, exponent: String(exponent), messages },
    display: `${modulus} ${exponent}\n${messages.length}\n${messages.join(" ")}`,
  };
}
