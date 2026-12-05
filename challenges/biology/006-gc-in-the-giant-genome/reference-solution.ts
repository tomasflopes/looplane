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
  let best = -1n;
  let bestQuery = 0;
  const q = Number(lines[1]);
  for (let i = 0; i < q; i++) {
    const [left, right] = lines[2 + i].split(" ").map(BigInt);
    const count = upTo(right) - upTo(left - 1n);
    if (count > best) {
      best = count;
      bestQuery = i + 1;
    }
  }
  return `${best} ${bestQuery}`;
}
