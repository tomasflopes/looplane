export function solve(value: unknown) {
  const lines = value as string[];
  const motif = lines[0];
  const period = BigInt(motif.length);
  const prefix = [0n];
  for (const base of motif)
    prefix.push(
      prefix[prefix.length - 1] + (base === "G" || base === "C" ? 1n : 0n),
    );
  const upTo = (x: bigint) =>
    (x / period) * prefix[motif.length] + prefix[Number(x % period)];
  let best = 0n;
  for (const line of lines.slice(1)) {
    const [left, right] = line.split(" ").map(BigInt);
    const count = upTo(right) - upTo(left - 1n);
    if (count > best) best = count;
  }
  return String(best);
}
