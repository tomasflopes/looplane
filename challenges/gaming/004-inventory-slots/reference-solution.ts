export function solve(value: unknown) {
  const lines = value as string[];
  const stacks = lines[0].split(" ").map(Number);
  const counts = new Array<number>(stacks.length).fill(0);
  const slotsUsed = () =>
    counts.reduce((sum, count, t) => sum + Math.ceil(count / stacks[t]), 0);
  let peak = 0;
  for (const line of lines.slice(1)) {
    const [kind, type, amount] = line.split(" ");
    const t = Number(type) - 1;
    if (kind === "+") counts[t] += Number(amount);
    else counts[t] = Math.max(0, counts[t] - Number(amount));
    peak = Math.max(peak, slotsUsed());
  }
  return String(peak * slotsUsed());
}
