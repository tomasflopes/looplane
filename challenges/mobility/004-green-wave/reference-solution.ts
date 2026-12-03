export function solve(value: unknown) {
  let current = 0;
  let longest = 0;
  for (const light of value as string) {
    current = light === "G" ? current + 1 : 0;
    longest = Math.max(longest, current);
  }
  return String(longest);
}
