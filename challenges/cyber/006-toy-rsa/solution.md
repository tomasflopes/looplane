# Square and multiply

## The idea

A loop that multiplies `M` by itself `E` times is out of the question when `E` is about 10¹⁸. The way out is to **square** instead. Squaring doubles the exponent: `M`, `M²`, `M⁴`, `M⁸`, `M¹⁶` and so on, so only about 60 squarings reach an exponent of 10¹⁸.

Any exponent is a sum of powers of 2, which is just its binary form. For example `13 = 8 + 4 + 1`, so `M¹³ = M⁸ × M⁴ × M¹`.

So walk through the bits of `E` from the lowest:

1. If the current bit is 1 (`e % 2 == 1`), multiply the result by the current `base`.
2. Square the `base`, so it becomes the next power.
3. Halve `e` (`e /= 2`), which moves on to the next bit.

Take `% n` after **every** multiplication. That is allowed because the remainder of a product only depends on the remainders of the factors, and it keeps every number below `n`, so a `long` never overflows.

## Tracing the example

Example 1: `N = 33`, `E = 7`, which is `111` in binary, and `M = 2`.

| e   | bit | result                            | base after squaring |
| --- | --- | --------------------------------- | ------------------- |
| 7   | 1   | 1 × 2 = 2                         | 4                   |
| 3   | 1   | 2 × 4 = 8                         | 16                  |
| 1   | 1   | 8 × 16 = 128, and 128 mod 33 = 29 | 256 mod 33 = 25     |

So `2⁷ mod 33 = 29`. The same method gives 14 for `M = 5` and 10 for `M = 10`. The total is 29 + 14 + 10 = 53.

## The code

```java
Scanner in = new Scanner(System.in);
long n = in.nextLong(), exponent = in.nextLong();
long total = 0;
while (in.hasNextLong()) {
  long base = in.nextLong() % n;
  long result = 1;
  long e = exponent;
  while (e > 0) {
    if (e % 2 == 1) result = result * base % n;
    base = base * base % n;
    e /= 2;
  }
  total += result;
}
System.out.println(total);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The base is reduced with `% n` before the loop starts, in case a message is as big as `N`. The two numbers multiplied are each below `N`, which is under 2 × 10⁹, so their product fits in a `long`.

Each message needs about 60 steps instead of 10¹⁸, which is **O(log E)**. This is how real encryption libraries do it, only with much bigger numbers.
