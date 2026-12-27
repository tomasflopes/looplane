export function solve(value: unknown) {
  let doubles = 0;
  let triples = 0;
  for (const line of value as string[]) {
    const tens = line.split(" ").filter((x) => Number(x) >= 10).length;
    if (tens >= 2) doubles++;
    if (tens >= 3) triples++;
  }
  return String(doubles * triples);
}
