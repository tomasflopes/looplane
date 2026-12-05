const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export function solve(value: unknown) {
  const trains = (value as string[])
    .slice(1)
    .map((l) => l.split(" ").map(minutes));
  const arrivals = trains.map((t) => t[0]).sort((a, b) => a - b);
  const departures = trains.map((t) => t[1]).sort((a, b) => a - b);
  let busy = 0;
  let most = 0;
  let leaving = 0;
  for (const arrival of arrivals) {
    while (departures[leaving] <= arrival) {
      busy--;
      leaving++;
    }
    busy++;
    most = Math.max(most, busy);
  }
  return String(most);
}
