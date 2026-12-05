export function solve(value: unknown) {
  const lines = value as string[];
  const [a, b] = lines[0].split(" ").map(BigInt);
  const experience = lines[2].split(" ").map(BigInt);
  let sum = 0n;
  let top = 0n;
  for (const xp of experience) {
    let low = 0n;
    let high = 2_000_000_000n;
    while (low < high) {
      const mid = (low + high + 1n) / 2n;
      const needed = (a * mid * (mid + 1n)) / 2n + b * mid;
      if (needed <= xp) low = mid;
      else high = mid - 1n;
    }
    sum += low;
    if (low > top) top = low;
  }
  return `${sum} ${top}`;
}
