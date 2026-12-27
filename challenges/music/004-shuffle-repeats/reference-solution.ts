export function solve(value: unknown) {
  const { library, plays } = value as { library: number; plays: number[] };
  const last = Array<number>(library + 1).fill(-1);
  let repeats = 0;
  let longest = 0;
  let start = 0;
  plays.forEach((song, i) => {
    if (last[song] >= 0) repeats++;
    if (last[song] >= start) start = last[song] + 1;
    last[song] = i;
    longest = Math.max(longest, i - start + 1);
  });
  return String(repeats * longest);
}
