# Work in cents and ten-thousandths

## The idea

Decimals are a trap with money: a `double` can't hold values like 0.1 exactly, and rounding errors creep in. The cure is to work only with whole numbers.

1. **Prices.** Remove the dot from `12.50` to get `1250`, the price in cents. `price.replace(".", "")` and `Long.parseLong` do it.
2. **Rate.** The same trick turns `1.0875` into `10875`, which is the rate in ten-thousandths.
3. **Convert.** A price of `cents` is worth `cents × rate / 10000` cents after conversion. To round to the nearest cent with halves going up, add half of 10000 before dividing: `(cents × rate + 5000) / 10000`, using integer division.
4. Add the rounded results of all prices.

At the end, split the total with `/ 100` for euros and `% 100` for cents, and print the cents with two digits (`%02d`).

## Tracing the example

Example 1 with the rate `10875`:

| Price | cents | cents × 10875 | + 5000     | / 10000 |
| ----- | ----- | ------------- | ---------- | ------- |
| 10.00 | 1000  | 10,875,000    | 10,880,000 | 1088    |
| 2.50  | 250   | 2,718,750     | 2,723,750  | 272     |
| 0.01  | 1     | 10,875        | 15,875     | 1       |

The total is 1361 cents, which is 13 euros and 61 cents. The answer is `13.61`.

## The code

```java
Scanner in = new Scanner(System.in);
long rate = Long.parseLong(in.next().replace(".", ""));
long total = 0;
while (in.hasNext()) {
  long cents = Long.parseLong(in.next().replace(".", ""));
  total += (cents * rate + 5000) / 10000;
}
System.out.printf("%d.%02d%n", total / 100, total % 100);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

Each price is rounded **before** it is added to the total, as the statement says. Rounding the final sum instead can give a different answer.

A price of up to 5000.00 euros is 500,000 cents, and times a rate of at most 2.0000 (20000) that is 10¹⁰, comfortably inside a `long`. One pass: **O(n)**.
