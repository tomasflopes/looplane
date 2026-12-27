export function solve(value: unknown) {
  const matches = value as string[];
  // ways[h][a]: orders of goals reaching h-a without the home team behind.
  const ways = Array.from({ length: 31 }, () => Array<bigint>(31).fill(0n));
  for (let h = 0; h <= 30; h++)
    for (let a = 0; a <= h; a++) {
      if (h === 0 && a === 0) ways[h][a] = 1n;
      else
        ways[h][a] =
          (h > 0 ? ways[h - 1][a] : 0n) + (a > 0 ? ways[h][a - 1] : 0n);
    }
  let best = 0;
  let bestWays = -1n;
  matches.forEach((match, i) => {
    const [h, a] = match.split("-").map(Number);
    const w = ways[h][a];
    if (w > bestWays) {
      best = i + 1;
      bestWays = w;
    }
  });
  return String(BigInt(best) * bestWays);
}
