# The least common multiple

Two monitors beep together at the moments that are multiples of **both** `A` and `B`. Those are exactly the multiples of their **least common multiple**, `lcm(A, B)`. So the number of flashes up to `T` is just `T / lcm(A, B)`.

To get the lcm, find the **greatest common divisor** with Euclid's algorithm, a short loop, then use `lcm = A / gcd × B`. Divide before you multiply to keep the numbers small.

```java
Scanner in = new Scanner(System.in);
long t = in.nextLong();
int n = in.nextInt();
long total = 0, bestCount = -1;
int best = 0;
for (int i = 1; i <= n; i++) {
  long a = in.nextLong(), b = in.nextLong();
  long x = a, y = b;
  while (y != 0) {
    long r = x % y;
    x = y;
    y = r;
  }
  long together = t / (a / x * b);
  total += together;
  if (together > bestCount) {
    best = i;
    bestCount = together;
  }
}
System.out.println(total + " " + best);
```

Euclid's loop takes a handful of steps even for big numbers, so the whole ward is **O(n)** work.
