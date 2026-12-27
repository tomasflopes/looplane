# Binary search on the level

## The idea

The total cost of reaching level `k` has a formula, so you don't need to add up the levels one by one:

```text
total(k) = a × (1 + 2 + ... + k) + b × k = a × k × (k + 1) / 2 + b × k
```

A player with `xp` points is at the highest `k` where `total(k) <= xp`. The total keeps getting bigger as `k` grows, which means you can find that `k` with **binary search**: keep a range `[low, high]` that must contain the answer and test the middle.

1. Start with `low = 0` and `high = 2,000,000,000`. No level that high can be paid for with 10¹⁸ points.
2. Take `mid = (low + high + 1) / 2`. The `+ 1` makes the middle round up, so the loop always makes progress.
3. If `total(mid) <= xp`, level `mid` is affordable, so the answer is at least `mid`: `low = mid`. Otherwise `high = mid - 1`.
4. Stop when `low == high`. That is the level.

Do this for every player and add up the levels.

## Tracing the example

Example 1 has `a = 2`, `b = 3` and the player with 20 points. We search between 0 and 2,000,000,000, so the first steps are huge jumps. Following the final steps instead, the question is simply which of these totals fit under 20:

| Level k | total(k) = 2 × k(k+1)/2 + 3k | Fits under 20? |
| ------- | ---------------------------- | -------------- |
| 1       | 2 + 3 = 5                    | yes            |
| 2       | 6 + 6 = 12                   | yes            |
| 3       | 12 + 9 = 21                  | no             |

The binary search converges on level 2. In the same way 21 points gives level 3 (since `total(3) = 21` fits exactly) and 4 points gives level 0. The levels 2, 3 and 0 add up to `5`.

## The code

```java
Scanner in = new Scanner(System.in);
long a = in.nextLong(), b = in.nextLong();
long sum = 0;
while (in.hasNextLong()) {
  long xp = in.nextLong();
  long low = 0, high = 2_000_000_000L;
  while (low < high) {
    long mid = (low + high + 1) / 2;
    long needed = a * mid * (mid + 1) / 2 + b * mid;
    if (needed <= xp) low = mid;
    else high = mid - 1;
  }
  sum += low;
}
System.out.println(sum);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The numbers stay inside a `long`. A player has at most 10¹⁸ points and `a` is at most 4, so the search never tests a level big enough to overflow: reaching level 1,500,000,000 would already cost more than 10¹⁸ points. The upper limit of 2,000,000,000 is just a safe ceiling.

Each player needs about 31 halvings of the range, so the work is **O(players × log range)**. Adding up the costs level by level would take over a billion steps for a single big player.
