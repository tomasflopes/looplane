const pad = (n: number) => String(n).padStart(2, "0");

export function solve(value: unknown) {
  const times = (value as string[])[1].split(" ").map((t) => {
    const [h, m, s] = t.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  });
  let longest = -1;
  let began = 0;
  for (let i = 1; i < times.length; i++) {
    if (times[i] - times[i - 1] > longest) {
      longest = times[i] - times[i - 1];
      began = times[i - 1];
    }
  }
  const h = Math.floor(began / 3600);
  return `${longest} ${pad(h)}:${pad(Math.floor((began % 3600) / 60))}:${pad(began % 60)}`;
}
