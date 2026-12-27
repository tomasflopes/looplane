# Two running sums and a yesterday flag

## The idea

You need the total of the last `S` prices and the last `L` prices on every day. Adding them up again each day would repeat work. Instead keep two **running sums** and slide them along:

- Each new day, add today's price to both sums.
- If the short window now has more than `S` prices, subtract the price that dropped out (the one `S` days back). Do the same for the long window with `L`.

From day `L` on, compare the averages without dividing: `shortSum * L > longSum * S` says the short average is above.

Keep what happened the day before in `wasAbove`. It starts empty, because day `L` has no day before it. A golden cross is a day where the short average is above and `wasAbove` is exactly `false`. Record the day of the first cross.

## Tracing the example

Example 3 has `S = 1`, `L = 2` and prices `5 4 6 3 7`.

| Day | shortSum | longSum | shortSum × 2 > longSum × 1 | wasAbove | Cross?                  |
| --- | -------- | ------- | -------------------------- | -------- | ----------------------- |
| 2   | 4        | 9       | 8 > 9, no                  | none     | no                      |
| 3   | 6        | 10      | 12 > 10, yes               | no       | yes, count 1, first = 3 |
| 4   | 3        | 9       | 6 > 9, no                  | yes      | no                      |
| 5   | 7        | 10      | 14 > 10, yes               | no       | yes, count 2            |

The answer is 2 × 3 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
int shortWindow = in.nextInt(), longWindow = in.nextInt();
int[] prices = in.tokens().mapToInt(Integer::parseInt).toArray();
int n = prices.length;
int[] price = new int[n + 1];    // price[1] is day 1
for (int day = 1; day <= n; day++) price[day] = prices[day - 1];

long shortSum = 0, longSum = 0;
int wasAbove = -1;               // -1: no day to compare with yet
int crosses = 0, first = 0;
for (int day = 1; day <= n; day++) {
  shortSum += price[day];
  longSum += price[day];
  if (day > shortWindow) shortSum -= price[day - shortWindow];
  if (day > longWindow) longSum -= price[day - longWindow];
  if (day < longWindow) continue;

  int above = shortSum * longWindow > longSum * shortWindow ? 1 : 0;
  if (above == 1 && wasAbove == 0) {
    crosses++;
    if (first == 0) first = day;
  }
  wasAbove = above;
}
System.out.println(crosses * first);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Multiplying instead of dividing keeps everything in whole numbers, so there are no rounding surprises when the two averages are very close. The sums are `long`.

Every price enters each window once and leaves it once, so the work is **O(n)**, not **O(n × L)**.
