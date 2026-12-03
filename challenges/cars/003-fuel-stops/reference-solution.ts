export function solve(value: unknown) {
  const { length, range, stations } = value as {
    length: number;
    range: number;
    stations: number[];
  };
  let reach = range;
  let stops = 0;
  let next = 0;
  while (reach < length) {
    let farthest = -1;
    while (next < stations.length && stations[next] <= reach)
      farthest = stations[next++];
    if (farthest < 0) throw new Error("Unreachable route");
    reach = farthest + range;
    stops++;
  }
  return String(stops);
}
