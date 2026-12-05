export function solve(value: unknown) {
  const { modulus, exponent, messages } = value as {
    modulus: number;
    exponent: string;
    messages: number[];
  };
  const m = BigInt(modulus);
  let total = 0n;
  for (const message of messages) {
    let result = 1n;
    let base = BigInt(message) % m;
    let e = BigInt(exponent);
    while (e > 0n) {
      if (e % 2n === 1n) result = (result * base) % m;
      base = (base * base) % m;
      e /= 2n;
    }
    total += result;
  }
  return String(total);
}
