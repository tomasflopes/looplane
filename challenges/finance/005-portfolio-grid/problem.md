# Portfolio Grid

An investor follows many [shares](https://en.wikipedia.org/wiki/Share_%28finance%29). A grid shows the price of every share on every day: each row is one share and each column is one day, so the number in row `a`, column `d` is the price of share `a` on day `d`, in whole cents. Shares and days are numbered from 1.

Two questions:

1. **The best single trade.** For one share, you may buy on some day and sell on a **later** day. The [profit](https://en.wikipedia.org/wiki/Profit_%28economics%29) is the sell price minus the buy price. The best profit of a share is the largest profit over all such pairs of days, or 0 if the price never rises (you simply don't trade). Which share has the highest best profit? If several share the top profit, pick the one with the lowest number.
2. **The best day for the whole [portfolio](https://en.wikipedia.org/wiki/Portfolio_%28finance%29).** On each day, add up the prices of all the shares. Which day has the highest total? Pick the earliest on a tie.

## Input

The first line has the number of shares and the number of days. Each line after that is one share's prices.

## Output

Three numbers separated by spaces: the share with the best profit, its profit, and the best day for the portfolio.

## Example 1

```text
3 5
10 12 9 15 11
20 18 17 21 25
8 7 6 5 4
```

Best trade for each share:

| Share | Prices         | Best trade           | Profit |
| ----- | -------------- | -------------------- | ------ |
| 1     | 10 12 9 15 11  | buy 9, sell 15       | 6      |
| 2     | 20 18 17 21 25 | buy 17, sell 25      | 8      |
| 3     | 8 7 6 5 4      | the price only falls | 0      |

Share 2 wins with 8. The daily totals are 38, 37, 32, 41 and 40, so day 4 is the best. The answer is `2 8 4`.

## Example 2

```text
2 3
5 5 5
1 2 3
```

Share 1 never rises, so its profit is 0, and share 2 can buy at 1 and sell at 3 for a profit of 2. The daily totals are 6, 7 and 8, so day 3 is the best. The answer is `2 2 3`.
