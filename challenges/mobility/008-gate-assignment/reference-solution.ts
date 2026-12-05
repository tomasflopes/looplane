const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export function solve(value: unknown) {
  const flights = (value as string[])
    .slice(1)
    .map((l) => l.split(" ").map(minutes));
  const freeAt: number[] = [];
  const served: number[] = [];
  for (const [arrival, departure] of flights) {
    let gate = freeAt.findIndex((free) => free <= arrival);
    if (gate === -1) {
      gate = freeAt.length;
      freeAt.push(0);
      served.push(0);
    }
    freeAt[gate] = departure;
    served[gate]++;
  }
  return `${freeAt.length} ${served[0]}`;
}
