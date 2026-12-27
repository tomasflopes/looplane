export function solve(value: unknown) {
  const { minute, lines } = value as { minute: string; lines: string[] };
  const t = BigInt(minute);
  let atT = 0;
  let total = 0n;
  for (const line of lines) {
    const [every, first, end] = line.split(" ").map(BigInt);
    const last = end < t ? end : t;
    if (last >= first) total += (last - first) / every + 1n;
    if (t <= end && t >= first && (t - first) % every === 0n) atT++;
  }
  return String(BigInt(atT) * total);
}
