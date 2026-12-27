export function solve(value: unknown) {
  let difference = 0;
  let awayGoals = 0;
  for (const match of value as string[]) {
    const [home, away] = match.slice(1).split("-").map(Number);
    const atHome = match[0] === "H";
    const scored = atHome ? home : away;
    const conceded = atHome ? away : home;
    difference += scored - conceded;
    if (!atHome) awayGoals += scored;
  }
  return String(1000 * awayGoals + difference);
}
