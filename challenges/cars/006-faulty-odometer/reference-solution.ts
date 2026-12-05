export function solve(value: unknown) {
  let total = 0n;
  for (const reading of value as string[]) {
    let km = 0n;
    for (const c of reading) {
      const digit = Number(c);
      km = km * 9n + BigInt(digit > 4 ? digit - 1 : digit);
    }
    total += km;
  }
  return String(total);
}
