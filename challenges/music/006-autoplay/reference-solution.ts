export function solve(value: unknown) {
  const { start, plays, songs } = value as {
    start: number;
    plays: string;
    songs: string[];
  };
  const next = [0];
  const seconds = [0];
  for (const line of songs) {
    const [n, s] = line.split(" ").map(Number);
    next.push(n);
    seconds.push(s);
  }
  const k = BigInt(plays);
  const firstPlay = Array<number>(next.length).fill(-1);
  const order: number[] = [];
  const total = [0n]; // total[i] = seconds of the first i plays
  let song = start;
  while (firstPlay[song] < 0 && BigInt(order.length) < k) {
    firstPlay[song] = order.length;
    order.push(song);
    total.push(total[total.length - 1] + BigInt(seconds[song]));
    song = next[song];
  }
  if (BigInt(order.length) >= k) {
    const n = Number(k);
    return String(BigInt(order[n - 1]) * total[n]);
  }
  const tail = firstPlay[song];
  const loop = order.length - tail;
  const loopSeconds = total[order.length] - total[tail];
  const after = k - BigInt(tail);
  const laps = after / BigInt(loop);
  const rest = Number(after % BigInt(loop));
  const last = order[tail + ((rest + loop - 1) % loop)];
  const sum =
    total[tail] + laps * loopSeconds + (total[tail + rest] - total[tail]);
  return String(BigInt(last) * sum);
}
