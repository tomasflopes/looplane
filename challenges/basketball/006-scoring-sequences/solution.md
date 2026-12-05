# Build on smaller scores

Look at the **last** basket. To reach a score of `s`, the last basket was a 1, a 2 or a 3. Before it, the team had `s − 1`, `s − 2` or `s − 3` points. So:

```text
ways[s] = ways[s − 1] + ways[s − 2] + ways[s − 3]
```

and `ways[0] = 1`: before any basket, there is one way to have 0 points. Fill an array from 0 up to the highest score with one loop. Every count is reused, never recomputed.

Take `% 1_000_000_007` after each addition so the numbers stay inside a `long`.

```java
final long MOD = 1_000_000_007L;
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int[] scores = new int[n];
int max = 0;
for (int i = 0; i < n; i++) {
  scores[i] = in.nextInt();
  max = Math.max(max, scores[i]);
}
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

Trying every order branches three ways at each basket, which is about **3ⁿ** steps. The array needs one step per point: **O(max score)**.
