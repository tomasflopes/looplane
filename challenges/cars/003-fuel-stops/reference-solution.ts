export function solve(value: unknown) {
  const { length, range } = value as { length: number; range: number };
  const stations = [...(value as { stations: number[] }).stations].sort(
    (a, b) => a - b,
  );
  let reach = range;
  let stops = 0;
  let next = 0;
  while (reach < length) {
    let farthest = -1;
    while (next < stations.length && stations[next] <= reach)
      farthest = stations[next++];
    if (farthest < 0) return "-1";
    reach = farthest + range;
    stops++;
  }
  return String(stops);
}
