const MOD = 1_000_000_007n;

export function solve(value: unknown) {
  let total = 0n;
  for (const line of (value as string[]).slice(1)) {
    const [start, raise, months] = line.split(" ").map(BigInt);
    // months * (2 * start + (months - 1) * raise) / 2
    const sum = (months * (2n * start + (months - 1n) * raise)) / 2n;
    total = (total + sum) % MOD;
  }
  return String(total);
}
