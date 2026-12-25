# Golden Cross

Traders watch two [**moving averages**](https://en.wikipedia.org/wiki/Moving_average) of a [share price](https://en.wikipedia.org/wiki/Share_price). The average of the last `S` days is the **short** average and the average of the last `L` days is the **long** average, with `S` smaller than `L`. Both are recalculated every day.

The two averages can only be worked out once there are `L` days of prices. From day `L` onwards, each day the short average is either above the long average (strictly higher) or not above it (lower or equal). A [**golden cross**](https://en.wikipedia.org/wiki/Moving_average_crossover) happens on a day when the short average is above the long one, and on the day before it was not above it. The first day with both averages, day `L`, has no day before it, so it can never be a golden cross.

Count the golden crosses, and report the day number of the first one, or 0 if there is none. Days are numbered from 1.

Averages are fractions, so compare them without dividing. The short average is above the long average exactly when `shortSum × L > longSum × S`, where the sums are the totals of the last `S` and the last `L` prices.

## Input

The first line has `S` and `L`. The second line says how many days there are and the third line has the price for each day, in whole cents.

## Output

Two numbers separated by a space: the number of golden crosses, then the day of the first one (0 if none).

## Example 1

```text
2 3
9
10 10 10 12 14 9 8 15 16
```

| Day | Price | Short avg (2 days) | Long avg (3 days) | Short above? | Golden cross?                  |
| --- | ----- | ------------------ | ----------------- | ------------ | ------------------------------ |
| 3   | 10    | 10                 | 10                | no           | first day, never               |
| 4   | 12    | 11                 | 10.67             | yes          | yes, it was not above on day 3 |
| 5   | 14    | 13                 | 12                | yes          | no, already above              |
| 6   | 9     | 11.5               | 11.67             | no           | no                             |
| 7   | 8     | 8.5                | 10.33             | no           | no                             |
| 8   | 15    | 11.5               | 10.67             | yes          | yes                            |
| 9   | 16    | 15.5               | 13                | yes          | no                             |

There are 2 golden crosses, and the first is on day 4. The answer is `2 4`.

## Example 2

```text
1 2
3
5 6 4
```

On day 2 the short average (6) is above the long one (5.5), but that is the first day with both averages, so it doesn't count. On day 3 the short average (4) is below the long one (5). The answer is `0 0`.

## Example 3

```text
1 2
5
5 4 6 3 7
```

Day 2: 4 against 4.5, not above. Day 3: 6 against 5, above, so golden cross. Day 4: 3 against 4.5, not above. Day 5: 7 against 5, above, so another cross. The answer is `2 3`.
