const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export function solve(value: unknown) {
  let total = 0;
  for (const line of value as string[]) {
    const [, entry, exit] = line.split(" ");
    const stay = minutes(exit) - minutes(entry);
    if (stay <= 30) continue;
    total += Math.min(1200, Math.ceil(stay / 60) * 150);
  }
  return String(total);
}
