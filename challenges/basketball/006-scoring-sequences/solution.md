# Build each score from the smaller ones

## The idea

Look at the **last** basket of a sequence. To reach a score of `s`, that last basket was worth 1, 2 or 3. Before it, the team had `s - 1`, `s - 2` or `s - 3` points. Each way of reaching those smaller scores gives exactly one way of reaching `s`, so:

```text
ways[s] = ways[s - 1] + ways[s - 2] + ways[s - 3]
```

The starting point is `ways[0] = 1`: before any basket there is one way to have 0 points, the empty sequence. For `s = 1` and `s = 2`, leave out the terms that would use a negative score.

Fill an array from 0 up to the highest score in one loop. Every count is made once and used again by the larger scores. After each addition, take `% 1_000_000_007`, so the numbers stay small. Finally, add up `ways[score]` for every team, again with the remainder.

## Tracing the example

Filling the array from the start:

| s    | 0   | 1   | 2   | 3   | 4   | 5   | 6   |
| ---- | --- | --- | --- | --- | --- | --- | --- |
| ways | 1   | 1   | 2   | 4   | 7   | 13  | 24  |

For instance `ways[4] = ways[3] + ways[2] + ways[1] = 4 + 2 + 1 = 7`.

Example 1 has scores 3, 4 and 5: 4 + 7 + 13 = 24. Example 2 has scores 1, 2 and 6: 1 + 2 + 24 = 27.

## The code

```java
final long MOD = 1_000_000_007L;
Scanner in = new Scanner(System.in);
int[] scores = in.tokens().mapToInt(Integer::parseInt).toArray();
int max = 0;
for (int score : scores) max = Math.max(max, score);
long[] ways = new long[max + 1];
ways[0] = 1;
for (int s = 1; s <= max; s++) {
  long w = ways[s - 1];
  if (s >= 2) w += ways[s - 2];
  if (s >= 3) w += ways[s - 3];
  ways[s] = w % MOD;
}
long total = 0;
for (int score : scores) total = (total + ways[score]) % MOD;
System.out.println(total);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Trying every sequence one by one branches three ways at each basket, which is around 3 to the power of the score, hopeless for a score of 150. The array takes one step per point, so it is **O(max score)**.

The counts get huge, which is why the answer is asked modulo 1,000,000,007. Taking the remainder after each addition gives the same final result.
