export function solve(value: unknown) {
  return String((value as number[]).filter((tenths) => tenths >= 380).length);
}
