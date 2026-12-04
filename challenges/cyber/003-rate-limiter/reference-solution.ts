const seconds = (time: string) => {
  const [h, m, s] = time.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};

export function solve(value: unknown) {
  const { limit, times } = value as { limit: number; times: string[] };
  const accepted: number[] = [];
  let start = 0;
  let rejected = 0;
  for (const t of times.map(seconds)) {
    while (start < accepted.length && t - accepted[start] >= 60) start++;
    if (accepted.length - start < limit) accepted.push(t);
    else rejected++;
  }
  return String(rejected);
}
