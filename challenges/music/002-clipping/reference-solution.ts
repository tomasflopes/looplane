export function solve(value: unknown) {
  const { limit, samples } = value as { limit: number; samples: number[] };
  let events = 0;
  let longest = 0;
  let run = 0;
  for (const sample of samples) {
    if (Math.abs(sample) >= limit) {
      run++;
      if (run === 1) events++;
      longest = Math.max(longest, run);
    } else {
      run = 0;
    }
  }
  return String(events * longest);
}
