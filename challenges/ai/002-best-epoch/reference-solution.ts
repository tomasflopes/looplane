export function solve(value: unknown) {
  let best = 0;
  let bestVal = Infinity;
  let bestTrain = Infinity;
  (value as string[]).forEach((line, i) => {
    const [train, val] = line
      .split(" ")
      .map((x) => Math.round(Number(x) * 1000));
    if (val < bestVal || (val === bestVal && train < bestTrain)) {
      best = i + 1;
      bestVal = val;
      bestTrain = train;
    }
  });
  return String(best);
}
