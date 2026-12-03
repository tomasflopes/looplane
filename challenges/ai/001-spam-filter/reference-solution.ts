export function solve(value: unknown) {
  const { predicted, actual } = value as { predicted: string; actual: string };
  let correct = 0;
  for (let i = 0; i < actual.length; i++)
    if (predicted[i] === actual[i]) correct++;
  return String(correct);
}
