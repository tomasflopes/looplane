export function solve(value: unknown) {
  const { first, duration, laps } = value as {
    first: number;
    duration: string;
    laps: number[];
  };
  const d = BigInt(duration);
  if (d < BigInt(first)) return `0 ${d}`;
  const prefix = [0n];
  for (const lap of laps) prefix.push(prefix[prefix.length - 1] + BigInt(lap));
  const cycle = prefix[laps.length];
  const left = d - BigInt(first);
  const full = left / cycle;
  const rest = left % cycle;
  let done = 0;
  while (done < laps.length && prefix[done + 1] <= rest) done++;
  const completed = 1n + full * BigInt(laps.length) + BigInt(done);
  return `${completed} ${rest - prefix[done]}`;
}
