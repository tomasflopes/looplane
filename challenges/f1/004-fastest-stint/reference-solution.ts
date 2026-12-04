export function solve(value: unknown) {
  const { stint, laps } = value as { stint: number; laps: string[] };
  let best = Infinity;
  let window = 0;
  let length = 0;
  const times: number[] = [];
  for (const lap of laps) {
    if (lap === "P") {
      window = 0;
      length = 0;
      times.length = 0;
      continue;
    }
    const time = Number(lap);
    times.push(time);
    window += time;
    length++;
    if (length > stint) window -= times[times.length - 1 - stint];
    if (length >= stint) best = Math.min(best, window);
  }
  return String(best);
}
