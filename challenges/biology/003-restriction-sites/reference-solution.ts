export function solve(value: unknown) {
  const [pattern, strand] = value as string[];
  let count = 0;
  let first = 0;
  for (let i = 0; i + pattern.length <= strand.length; i++) {
    if (strand.startsWith(pattern, i)) {
      count++;
      if (first === 0) first = i + 1;
    }
  }
  return `${count} ${first}`;
}
