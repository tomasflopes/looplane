export function solve(value: unknown) {
  const lines = value as string[];
  const rate = BigInt(lines[0].replace(".", ""));
  let total = 0n;
  for (const amount of lines[2].split(" ")) {
    const cents = BigInt(amount.replace(".", ""));
    total += (cents * rate + 5000n) / 10000n;
  }
  const whole = total / 100n;
  const rest = total % 100n;
  return `${whole}.${String(rest).padStart(2, "0")}`;
}
