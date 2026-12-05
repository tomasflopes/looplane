const MOD = 1_000_000_007n;
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b));
const lcm = (a: bigint, b: bigint) => (a / gcd(a, b)) * b;

export function solve(value: unknown) {
  const lines = (value as string[]).slice(1);
  let any = 0n;
  let all = 0n;
  for (const line of lines) {
    const [days, a, b, c] = line.split(" ").map(BigInt);
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);
    const some =
      days / a +
      days / b +
      days / c -
      days / ab -
      days / ac -
      days / bc +
      days / abc;
    any = (any + (some % MOD)) % MOD;
    all = (all + ((days / abc) % MOD)) % MOD;
  }
  return `${any} ${all}`;
}
