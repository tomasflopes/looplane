export function solve(value: unknown) {
  let episodes = 0;
  let run = 0;
  let longest = 0;
  for (const tenths of value as number[]) {
    if (tenths >= 380) {
      if (run === 0) episodes++;
      run++;
      longest = Math.max(longest, run);
    } else run = 0;
  }
  return String(episodes * longest);
}
