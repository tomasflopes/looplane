export function solve(value: unknown) {
  const amounts = (value as string[])[1].split(" ").map(Number);
  return String(amounts.reduce((sum, a) => sum + a, 0));
}
