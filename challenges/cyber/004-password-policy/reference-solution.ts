export function solve(value: unknown) {
  return String(
    (value as string[]).filter(
      (p) =>
        p.length >= 10 &&
        /[A-Z]/.test(p) &&
        /[a-z]/.test(p) &&
        /[0-9]/.test(p) &&
        /[!@#$%&*]/.test(p),
    ).length,
  );
}
