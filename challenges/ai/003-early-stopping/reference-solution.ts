export function solve(value: unknown) {
  const { patience, minDelta, losses } = value as {
    patience: number;
    minDelta: string;
    losses: string[];
  };
  const toInt = (x: string) => Math.round(Number(x) * 1000);
  const delta = toInt(minDelta);
  let best = toInt(losses[0]);
  let bestEpoch = 1;
  let wait = 0;
  for (let i = 1; i < losses.length; i++) {
    const loss = toInt(losses[i]);
    if (best - loss > delta) {
      best = loss;
      bestEpoch = i + 1;
      wait = 0;
    } else if (++wait === patience) {
      return String((i + 1) * bestEpoch);
    }
  }
  return String(losses.length * bestEpoch);
}
