export function solve(value: unknown) {
  const { teams, matches } = value as { teams: string[]; matches: string[] };
  const points = teams.map(() => 0);
  const scored = teams.map(() => 0);
  const conceded = teams.map(() => 0);
  for (const match of matches) {
    const [home, score, away] = match.split(" ");
    const [hg, ag] = score.split("-").map(Number);
    const h = teams.indexOf(home);
    const a = teams.indexOf(away);
    scored[h] += hg;
    conceded[h] += ag;
    scored[a] += ag;
    conceded[a] += hg;
    if (hg > ag) points[h] += 3;
    else if (hg < ag) points[a] += 3;
    else {
      points[h]++;
      points[a]++;
    }
  }
  const order = teams.map((_, i) => i);
  order.sort(
    (x, y) =>
      points[y] - points[x] ||
      scored[y] - conceded[y] - (scored[x] - conceded[x]) ||
      scored[y] - scored[x] ||
      (teams[x] < teams[y] ? -1 : 1),
  );
  return String(
    order.reduce((total, team, i) => total + (team + 1) * (i + 1), 0),
  );
}
