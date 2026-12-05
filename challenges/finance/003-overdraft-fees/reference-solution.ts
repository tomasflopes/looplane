export function solve(value: unknown) {
  const lines = value as string[];
  let balance = Number(lines[0]);
  let fees = 0;
  for (const amount of lines[2].split(" ").map(Number)) {
    balance += amount;
    if (amount < 0 && balance < 0) {
      balance -= 500;
      fees++;
    }
  }
  return `${fees} ${balance}`;
}
