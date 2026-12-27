export function solve(value: unknown) {
  let home = 0;
  let away = 0;
  let since = 0;
  let led = 0;
  let lastLeader = "";
  let changes = 0;
  for (const line of value as string[]) {
    const [q, clock, team, points] = line.split(" ");
    const [m, s] = clock.split(":").map(Number);
    const t = Number(q) * 720 - (m * 60 + s);
    if (home > away) led += t - since;
    since = t;
    if (team === "H") home += Number(points);
    else away += Number(points);
    const leader = home > away ? "H" : away > home ? "A" : "";
    if (leader && leader !== lastLeader) {
      if (lastLeader) changes++;
      lastLeader = leader;
    }
  }
  if (home > away) led += 2880 - since;
  return String(led * changes);
}
