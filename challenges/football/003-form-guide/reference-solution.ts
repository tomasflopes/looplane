export function solve(value: unknown) {
  const points = [...(value as string)]
    .filter((r) => r !== "-")
    .map((r) => (r === "W" ? 3 : r === "D" ? 1 : 0));
  let form = 0;
  for (let i = 0; i < 10; i++) form += points[i];
  let max = form;
  let min = form;
  for (let i = 10; i < points.length; i++) {
    form += points[i] - points[i - 10];
    max = Math.max(max, form);
    min = Math.min(min, form);
  }
  return String(100 * max + min);
}
