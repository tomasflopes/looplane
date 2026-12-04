export function solve(value: unknown) {
  const total = (value as number[]).reduce((sum, s) => sum + s, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${Math.floor(total / 3600)}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}
