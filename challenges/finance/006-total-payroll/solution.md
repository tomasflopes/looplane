# A formula for the sum, with exact halving

## The idea

Adding the months one at a time is out of the question when `N` is 10¹⁸. The total of an arithmetic sequence like this one has a formula. The first and last term are `S` and `S + (N - 1) × R`, and the average of an evenly growing list is the average of its ends, so:

```text
total = N × (2S + (N - 1) × R) / 2
```

The numbers in that formula are far too big for a `long`, so take the remainder step by step. The tricky part is the division by 2: you can't divide a remainder by 2 safely. Instead make the division exact **before** taking remainders:

- If `N` is even, divide `N` by 2 first: `total = (N / 2) × (2S + (N - 1) × R)`.
- If `N` is odd, then `N - 1` is even, so divide that part: `total = N × (S + (N - 1) / 2 × R)`.

Now every factor is a whole number, and you take the remainder of each factor before multiplying: `(a mod M) × (b mod M) mod M`. Each product is below about 10¹⁸ and fits in a `long`.

Add each employee's total to the running answer, again taking the remainder.

## Tracing the example

Take the first employee of example 1: `S = 100`, `R = 10`, `N = 3`. `N` is odd, so use the second form:

```text
N × (S + (N - 1) / 2 × R) = 3 × (100 + 1 × 10) = 3 × 110 = 330
```

The second employee has `N = 4`, which is even:

```text
(N / 2) × (2S + (N - 1) × R) = 2 × (100 + 3 × 5) = 2 × 115 = 230
```

The two add up to 560. In example 3, `N = 10¹⁸` is even, so `(N / 2) × (2 + (N - 1) × 0) = 5 × 10¹⁷ × 2 = 10¹⁸`, and its remainder is 49.

## The code

```java
final long MOD = 1_000_000_007L;
Scanner in = new Scanner(System.in);
long total = 0;
while (in.hasNextLong()) {
  long start = in.nextLong(), raise = in.nextLong(), months = in.nextLong();
  long paid;
  if (months % 2 == 0) {
    long last = (2 * start % MOD + (months - 1) % MOD * raise % MOD) % MOD;
    paid = (months / 2) % MOD * last % MOD;
  } else {
    long average = (start % MOD + (months - 1) / 2 % MOD * raise % MOD) % MOD;
    paid = months % MOD * average % MOD;
  }
  total = (total + paid) % MOD;
}
System.out.println(total);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The values `S` and `R` are at most a million, so `2 * start` and each remainder-times-`raise` product stay far below the limit of a `long`. Every factor is reduced to below 1,000,000,007 before it is multiplied, so a product is at most about 10¹⁸.

Each employee needs a fixed number of operations, so the work is **O(n)**, whatever the number of months.
