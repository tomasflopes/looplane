export function solve(value: unknown) {
  const table = new Map<string, { points: number; diff: number }>();
  const add = (team: string, scored: number, conceded: number) => {
    const row = table.get(team) ?? { points: 0, diff: 0 };
    row.points += scored > conceded ? 3 : scored === conceded ? 1 : 0;
    row.diff += scored - conceded;
    table.set(team, row);
  };
  for (const match of value as string[]) {
    const [home, score, away] = match.split(" ");
    const [h, a] = score.split("-").map(Number);
    add(home, h, a);
    add(away, a, h);
  }
  const [champion] = [...table.entries()].sort(
    ([nameA, a], [nameB, b]) =>
      b.points - a.points || b.diff - a.diff || (nameA < nameB ? -1 : 1),
  );
  return champion[0];
}
