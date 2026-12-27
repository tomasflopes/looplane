# Flashes happen at the multiples of the lcm

## The idea

You can't simulate 10¹⁸ milliseconds, so find a formula.

The monitors beep together at the moments that are multiples of both `A` and `B`. Those are exactly the multiples of one number, the **least common multiple**, written `lcm(A, B)`: the smallest positive number that both `A` and `B` divide. So the flashes happen at `lcm`, `2 * lcm`, `3 * lcm`, and so on, and the number of them up to `T` is `T / lcm`, using integer division.

To get the lcm, first find the **greatest common divisor**, the `gcd`, with Euclid's algorithm. Start with `x = a` and `y = b`, and repeat: replace `(x, y)` with `(y, x % y)` until `y` is 0. Then `x` is the gcd. The lcm is `a / gcd * b`. Dividing before multiplying keeps the numbers small.

Add up the counts of all the patients.

## Tracing the example

Patient 1 of example 1 has `A = 4` and `B = 6`.

- Euclid: `(4, 6)` becomes `(6, 4)`, then `(4, 2)`, then `(2, 0)`. The gcd is 2.
- The lcm is 4 / 2 × 6 = 12.
- Flashes up to 100: `100 / 12 = 8`.

The other patients: `(5, 10)` has lcm 10 and `100 / 10 = 10` flashes. `(7, 9)` has lcm 63 and `100 / 63 = 1` flash. The total is 8 + 10 + 1, so the answer is `19`.

## The code

```java
Scanner in = new Scanner(System.in);
long t = in.nextLong();
long total = 0;
while (in.hasNextLong()) {
  long a = in.nextLong(), b = in.nextLong();
  long x = a, y = b;
  while (y != 0) {
    long r = x % y;
    x = y;
    y = r;
  }
  total += t / (a / x * b);
}
System.out.println(total);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Everything is a `long`, because `T` is far bigger than an `int` can hold. Euclid's loop needs only a few dozen steps even for huge numbers, so the whole ward takes **O(n)** time.
