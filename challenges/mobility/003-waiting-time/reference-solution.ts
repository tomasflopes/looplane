const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export function solve(value: unknown) {
  const { capacity, buses, passengers } = value as {
    capacity: number;
    buses: string[];
    passengers: string[];
  };
  const arrivals = passengers.map(minutes);
  let next = 0;
  let wait = 0;
  for (const bus of buses.map(minutes)) {
    let seats = capacity;
    while (seats > 0 && next < arrivals.length && arrivals[next] <= bus) {
      wait += bus - arrivals[next];
      next++;
      seats--;
    }
  }
  return String(wait * (arrivals.length - next));
}
