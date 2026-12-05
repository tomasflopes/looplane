export function solve(value: unknown) {
  const { duration, patients } = value as {
    duration: string;
    patients: string[];
  };
  const t = BigInt(duration);
  let total = 0n;
  let best = 0;
  let bestCount = -1n;
  patients.forEach((line, i) => {
    const [a, b] = line.split(" ").map(BigInt);
    let x = a;
    let y = b;
    while (y !== 0n) [x, y] = [y, x % y];
    const together = t / ((a / x) * b);
    total += together;
    if (together > bestCount) {
      best = i + 1;
      bestCount = together;
    }
  });
  return `${total} ${best}`;
}
