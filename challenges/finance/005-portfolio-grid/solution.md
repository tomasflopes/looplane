# Rows for trades, columns for totals

## The idea

The two questions look at the grid in two directions.

**Best trade, row by row.** For each share, walk along its days from left to right and keep the **lowest price so far**, `low`. Selling today after buying at the lowest earlier price gives `price - low`. Keep the largest of these as that share's profit. The profit starts at 0, which covers a share that never rises. Update `low` **after** using it, so you can't buy and sell on the same day.

Then compare the shares: one replaces the best only when its profit is **strictly** larger, which keeps the lowest number on a tie. The best profit starts at `-1`, so share 1 is always taken first.

**Best day, column by column.** For each day, add up the prices of all shares. Keep the day with the largest total, again replacing only when strictly larger so the earliest day wins.

## Tracing the example

Share 1 of example 1, prices `10 12 9 15 11`:

| Day | Price | low before | Price - low | Profit so far | low after |
| --- | ----- | ---------- | ----------- | ------------- | --------- |
| 1   | 10    |            |             | 0             | 10        |
| 2   | 12    | 10         | 2           | 2             | 10        |
| 3   | 9     | 10         | -1          | 2             | 9         |
| 4   | 15    | 9          | 6           | 6             | 9         |
| 5   | 11    | 9          | 2           | 6             | 9         |

The profit of share 1 is 6. The same walk gives 8 for share 2 and 0 for share 3.

For the days, the columns add up to `10 + 20 + 8 = 38`, `37`, `32`, `41` and `40`. The largest is 41 on day 4. The answer is 2 × 8 × 4 = `64`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] price = lines.toArray(new int[0][]);
int assets = price.length, days = price[0].length;

int bestAsset = 0, bestProfit = -1;
for (int a = 0; a < assets; a++) {
  int low = price[a][0];
  int profit = 0;
  for (int d = 1; d < days; d++) {
    profit = Math.max(profit, price[a][d] - low);
    low = Math.min(low, price[a][d]);
  }
  if (profit > bestProfit) {
    bestProfit = profit;
    bestAsset = a + 1;
  }
}

int peakDay = 0;
long peakValue = -1;
for (int d = 0; d < days; d++) {
  long total = 0;
  for (int a = 0; a < assets; a++) total += price[a][d];
  if (total > peakValue) {
    peakValue = total;
    peakDay = d + 1;
  }
}
System.out.println(bestAsset * bestProfit * peakDay);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

Checking every pair of buy and sell days would also work, but it takes **O(days²)** for each share. Remembering the lowest price so far gets the same answer in one pass over the row.

The whole program touches each cell twice, once per question: **O(assets × days)**.
