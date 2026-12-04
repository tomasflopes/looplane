export function solve(value: unknown) {
  let team = "";
  let run = 0;
  let best = 0;
  for (const event of value as string[]) {
    const [scorer, points] = event.split(" ");
    run = scorer === team ? run + Number(points) : Number(points);
    team = scorer;
    best = Math.max(best, run);
  }
  return String(best);
}
