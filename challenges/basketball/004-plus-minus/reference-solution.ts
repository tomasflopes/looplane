export function solve(value: unknown) {
  const onCourt = Array<boolean>(13).fill(false);
  const score = Array<number>(13).fill(0);
  for (let p = 1; p <= 5; p++) onCourt[p] = true;
  for (const line of value as string[]) {
    const [kind, a, b] = line.split(" ");
    if (kind === "SUB") {
      onCourt[Number(a)] = true;
      onCourt[Number(b)] = false;
    } else {
      const change = kind === "H" ? Number(a) : -Number(a);
      for (let p = 1; p <= 12; p++) if (onCourt[p]) score[p] += change;
    }
  }
  let best = 1;
  let worst = 1;
  for (let p = 2; p <= 12; p++) {
    if (score[p] > score[best]) best = p;
    if (score[p] < score[worst]) worst = p;
  }
  return `${best} ${score[best]} ${worst} ${score[worst]}`;
}
