export function solve(value: unknown) {
  return String(
    (value as string[]).reduce((total, score) => {
      const [scored, conceded] = score.split("-").map(Number);
      return total + scored - conceded;
    }, 0),
  );
}
