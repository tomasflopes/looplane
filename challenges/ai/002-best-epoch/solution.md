# One pass with a two-level comparison

Keep the best epoch seen so far, together with its two losses. A new epoch replaces it only if it is **strictly** better: a lower validation loss, or the same validation loss with a lower training loss. Because a full tie never replaces the current best, the earliest epoch wins rule 3 for free.

Comparing decimals with `==` can go wrong because of rounding, so turn each loss into a whole number of thousandths first.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int best = 0;
long bestVal = Long.MAX_VALUE, bestTrain = Long.MAX_VALUE;
for (int i = 1; i <= n; i++) {
  long train = Math.round(in.nextDouble() * 1000);
  long val = Math.round(in.nextDouble() * 1000);
  if (val < bestVal || (val == bestVal && train < bestTrain)) {
    best = i;
    bestVal = val;
    bestTrain = train;
  }
}
System.out.println(best);
```

A common mistake is using `<=`, which keeps the **last** of the tied epochs instead of the first. **O(n)** time.
