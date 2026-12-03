export function solve(value: unknown) {
  return String(
    (value as number[]).filter((bpm) => bpm < 60 || bpm > 100).length,
  );
}
