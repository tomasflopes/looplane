export function solve(value: unknown) {
  const [pattern, strand] = value as string[];
  let sum = 0;
  for (let i = 0; i + pattern.length <= strand.length; i++) {
    if (strand.startsWith(pattern, i)) sum += i + 1;
  }
  return String(sum);
}
