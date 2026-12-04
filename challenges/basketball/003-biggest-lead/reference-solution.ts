export function solve(value: unknown) {
  let home = 0;
  let away = 0;
  let lead = 0;
  for (const event of value as string[]) {
    const [team, points] = event.split(" ");
    if (team === "H") home += Number(points);
    else away += Number(points);
    lead = Math.max(lead, Math.abs(home - away));
  }
  return String(lead);
}
