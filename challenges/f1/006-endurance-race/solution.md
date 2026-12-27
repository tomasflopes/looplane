# Count the full repeats with a division

## The idea

The race is far too long to simulate lap by lap, since `D` can be around 10¹⁸ milliseconds. The plan repeats, though, so the same lengths of time come around again and again.

1. Take away the first lap. If `D` is smaller than `F`, the race ends before the first lap does: no completed laps, and `D` milliseconds into the first one.
2. What is left is `D - F` milliseconds of the repeating plan. One full pass over the plan takes `cycle` milliseconds, the sum of all its laps. The number of complete passes is `(D - F) / cycle`, and the time left over is `(D - F) % cycle`.
3. Each full pass completes `n` laps.
4. The left-over time is less than one pass, so a short loop can find how many plan laps fit in it. Use running totals: `prefix[i]` is the time taken by the first `i` laps of the plan. Keep counting while `prefix[done + 1] <= rest`.

The laps completed are `1 + full * n + done`, and the time into the unfinished lap is `rest - prefix[done]`.

## Tracing the example

Example 1: `F = 100`, `D = 1000`, plan `90 80 95`.

- `prefix` is `0 90 170 265`, so `cycle = 265`.
- `D - F = 900`. Then `900 / 265 = 3` full passes, and `900 % 265 = 105` left over.
- Of the 105 left, the first lap (90) fits, but 170 does not, so `done = 1`.
- Laps completed: 1 + 3 × 3 + 1 = 11. Time into the next lap: 105 - 90 = 15.

The answer is 11 × 15 = `165`.

## The code

```java
Scanner in = new Scanner(System.in);
long first = in.nextLong(), d = in.nextLong();
long[] plan = in.tokens().mapToLong(Long::parseLong).toArray();
int n = plan.length;
long[] prefix = new long[n + 1];
for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + plan[i];

if (d < first) {
  System.out.println(0);
  return;
}
long left = d - first;
long full = left / prefix[n];
long rest = left % prefix[n];
int done = 0;
while (done < n && prefix[done + 1] <= rest) done++;
System.out.println((1 + full * n + done) * (rest - prefix[done]));
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Use `long` for every number, because `D` does not fit in an `int`. Comparing with `<=` matters: a lap that ends exactly at the moment `D` counts as completed, and then the time into the next lap is 0. The very short race, with `D < F`, needs its own early exit, as example 3 shows.

The loop only runs over one plan, so the work is **O(n)** no matter how long the race is.
