export function solve(value: unknown) {
  const lines = value as string[];
  const [short, long] = lines[0].split(" ").map(Number);
  const prices = lines[1].split(" ").map(Number);
  let shortSum = 0;
  let longSum = 0;
  let wasAbove: boolean | null = null;
  let crosses = 0;
  let first = 0;
  for (let day = 1; day <= prices.length; day++) {
    shortSum += prices[day - 1];
    longSum += prices[day - 1];
    if (day > short) shortSum -= prices[day - 1 - short];
    if (day > long) longSum -= prices[day - 1 - long];
    if (day < long) continue;
    const above = shortSum * long > longSum * short;
    if (above && wasAbove === false) {
      crosses++;
      if (first === 0) first = day;
    }
    wasAbove = above;
  }
  return String(crosses * first);
}
