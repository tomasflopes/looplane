export function solve(value: unknown) {
  const { window, plays } = value as { window: number; plays: number[] };
  const lastSeen = new Map<number, number>();
  let repeats = 0;
  plays.forEach((song, i) => {
    const last = lastSeen.get(song);
    if (last !== undefined && i - last <= window) repeats++;
    lastSeen.set(song, i);
  });
  return String(repeats);
}
