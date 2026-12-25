# Currency Converter

A shop in another country converts its prices into euros. Every price is written in the local currency with exactly two decimals, such as `12.50`. The [**rate**](https://en.wikipedia.org/wiki/Exchange_rate) says how many euros one unit of the local currency is worth, written with exactly four decimals, such as `1.0875`.

Each price is converted on its own: multiply it by the rate and [round](https://en.wikipedia.org/wiki/Rounding) the result to the nearest cent. If the result is exactly halfway between two whole cents, such as 1087.5, it rounds **up**. Then add up all the converted prices.

For example, with the rate 1.0875 a price of `10.00` becomes 10.00 × 1.0875 = 10.875 euros. That is 1087.5 cents, exactly halfway, so it rounds up to 1088 cents, or 10.88 euros.

## Input

The first line is the rate. The second line says how many prices there are and the third line has the prices, separated by spaces.

## Output

The total in euros, written with a dot and exactly two decimals.

## Example 1

```text
1.0875
3
10.00 2.50 0.01
```

| Price | In cents | Times the rate | Rounded |
| ----- | -------- | -------------- | ------- |
| 10.00 | 1000     | 1087.5         | 1088    |
| 2.50  | 250      | 271.875        | 272     |
| 0.01  | 1        | 1.0875         | 1       |

The total is 1088 + 272 + 1 = 1361 cents. The answer is `13.61`.

## Example 2

```text
0.9000
2
1.05 3.30
```

105 cents × 0.9 is 94.5, which rounds up to 95. 330 cents × 0.9 is exactly 297. The total is 392 cents. The answer is `3.92`.
