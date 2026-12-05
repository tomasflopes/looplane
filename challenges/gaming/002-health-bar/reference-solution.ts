export function solve(value: unknown) {
  let health = 100;
  let deaths = 0;
  for (const line of (value as string[]).slice(1)) {
    const [kind, amount] = line.split(" ");
    if (kind === "D") {
      health -= Number(amount);
      if (health <= 0) {
        deaths++;
        health = 100;
      }
    } else {
      health = Math.min(100, health + Number(amount));
    }
  }
  return `${deaths} ${health}`;
}
