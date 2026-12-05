export function solve(value: unknown) {
  const lines = value as string[];
  const limit = Number(lines[0]);
  const masses = lines[2]
    .split(" ")
    .map(Number)
    .sort((a, b) => a - b);
  let low = 0;
  let high = masses.length - 1;
  let trips = 0;
  while (low <= high) {
    if (low < high && masses[low] + masses[high] <= limit) low++;
    high--;
    trips++;
  }
  return String(trips);
}
