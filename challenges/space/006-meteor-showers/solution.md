# Count multiples with division and add back the overlaps

## The idea

You can't look at every one of up to 10¹⁸ days, so count with division instead.

**One shower.** The days up to `D` that are multiples of `a` number `D / a`, using integer division.

**Two showers together.** A day with showers `a` and `b` both visible is a multiple of both, which means a multiple of their **least common multiple**, `lcm(a, b)`. The `lcm` is the smallest number that both divide. It comes from the greatest common divisor, found with Euclid's loop: `lcm = a / gcd * b`.

**At least one shower.** Adding `D / a + D / b + D / c` counts the days with two showers twice and the days with three showers three times. Fix that step by step, which is called **inclusion and exclusion**:

```text
any = D/a + D/b + D/c - D/lcm(a,b) - D/lcm(a,c) - D/lcm(b,c) + D/lcm(a,b,c)
```

Take away every pair once, then add the triple back, because taking away the pairs removed the three-shower days one time too many.

**All three.** Those are the multiples of `lcm(a, b, c)`, so there are `D / lcm(a, b, c)` of them.

Add each line's counts to two running totals, taking the remainder after each addition.

## Tracing the example

Example 1 has `D = 30` with periods 2, 3 and 5.

| Part                      | Value            |
| ------------------------- | ---------------- |
| `D / 2 + D / 3 + D / 5`   | 15 + 10 + 6 = 31 |
| pairs, `lcm` 6, 10 and 15 | 5 + 3 + 2 = 10   |
| triple, `lcm` 30          | 1                |

The days with at least one shower are 31 - 10 + 1 = 22, and the days with all three are 1. The answer is 22 × 1 = `22`.

In example 3 every period is 1, so `D / 1 = 10¹⁸` days. The remainder `10¹⁸ mod 1,000,000,007` is 49.

## The code

```java
static long gcd(long a, long b) {
  while (b != 0) {
    long r = a % b;
    a = b;
    b = r;
  }
  return a;
}

static long lcm(long a, long b) {
  return a / gcd(a, b) * b;
}

public static void main(String[] args) {
  final long MOD = 1_000_000_007L;
  Scanner in = new Scanner(System.in);
  long anyTotal = 0, allTotal = 0;
  while (in.hasNextLong()) {
    long days = in.nextLong();
    long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
    long ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c), abc = lcm(ab, c);
    long some = days / a + days / b + days / c
        - days / ab - days / ac - days / bc + days / abc;
    anyTotal = (anyTotal + some % MOD) % MOD;
    allTotal = (allTotal + days / abc % MOD) % MOD;
  }
  System.out.println(anyTotal * allTotal);
}
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The periods are small, so the `lcm` of the three stays under a few hundred thousand and the divisions are cheap. The biggest intermediate value is the sum of three divisions, at most about 1.5 × 10¹⁸, which still fits in a `long`.

Each line costs a handful of divisions, so the whole input is **O(n)**, however large `D` is.
