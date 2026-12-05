const MOD = 1_000_000_007n;

export function solve(value: unknown) {
  const scores = value as number[];
  const ways = [1n];
  for (let s = 1; s <= Math.max(...scores); s++) {
    let w = ways[s - 1];
    if (s >= 2) w += ways[s - 2];
    if (s >= 3) w += ways[s - 3];
    ways.push(w % MOD);
  }
  let total = 0n;
  for (const score of scores) total += ways[score];
  return String(total % MOD);
}
