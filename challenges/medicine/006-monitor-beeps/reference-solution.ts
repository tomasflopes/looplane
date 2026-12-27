export function solve(value: unknown) {
  const { duration, patients } = value as {
    duration: string;
    patients: string[];
  };
  const t = BigInt(duration);
  let total = 0n;
  for (const line of patients) {
    const [a, b] = line.split(" ").map(BigInt);
    let x = a;
    let y = b;
    while (y !== 0n) [x, y] = [y, x % y];
    total += t / ((a / x) * b);
  }
  return String(total);
}
