export function solve(value: unknown) {
  const requests = (value as string[])
    .slice(1)
    .map((line) => line.split(" ").map(Number))
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  let count = 0;
  let free = 0;
  for (const [start, end] of requests) {
    if (start >= free) {
      count++;
      free = end;
    }
  }
  return `${count} ${free}`;
}
