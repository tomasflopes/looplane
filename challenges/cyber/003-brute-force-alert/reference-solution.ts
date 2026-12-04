export function solve(value: unknown) {
  const streak = new Map<string, number>();
  const flagged = new Set<string>();
  for (const line of value as string[]) {
    const [user, result] = line.split(" ");
    const current = result === "FAIL" ? (streak.get(user) ?? 0) + 1 : 0;
    streak.set(user, current);
    if (current >= 3) flagged.add(user);
  }
  return String(flagged.size);
}
