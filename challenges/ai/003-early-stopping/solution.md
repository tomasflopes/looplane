# A counter that only a real improvement resets

## The idea

Follow the rules one epoch at a time. Turn every loss into whole thousandths first, so that the comparison with `D` is exact.

Keep three things: the `best` loss, the epoch it came from, and `wait`, the counter. For each epoch after the first:

1. If `best - loss > delta`, the epoch is a real improvement. Update `best` and `bestEpoch`, and reset `wait` to 0.
2. Otherwise add 1 to `wait`. If `wait` has reached the patience `P`, training stops at this epoch, so remember it and leave the loop.

The part that is easy to get wrong is the update of `best`. It moves only on a real improvement, bigger than `D`. A loss that is a little lower, but not by more than `D`, leaves `best` where it is and still adds to the counter.

If the loop ends without reaching the patience, training ran to the last epoch, which is why `stop` starts at `n`.

## Tracing the example

Example 1 has `P = 2` and `D = 0.010`, which is 10 in thousandths. Loss 900 starts as best.

| Epoch | Loss | best - loss | Real improvement? | best | wait    |
| ----- | ---- | ----------- | ----------------- | ---- | ------- |
| 2     | 850  | 50          | yes               | 850  | 0       |
| 3     | 845  | 5           | no                | 850  | 1       |
| 4     | 830  | 20          | yes               | 830  | 0       |
| 5     | 835  | -5          | no                | 830  | 1       |
| 6     | 825  | 5           | no                | 830  | 2, stop |

Training stops at epoch 6 and the best loss came from epoch 4, so the answer is 6 × 4 = `24`.

## The code

```java
Scanner in = new Scanner(System.in);
int patience = in.nextInt();
long delta = Math.round(in.nextDouble() * 1000);
long[] losses = in.tokens().mapToLong(s -> Math.round(Double.parseDouble(s) * 1000)).toArray();
int n = losses.length;
long best = losses[0];
int bestEpoch = 1, wait = 0, stop = n;
for (int i = 2; i <= n; i++) {
  long loss = losses[i - 1];
  if (best - loss > delta) {
    best = loss;
    bestEpoch = i;
    wait = 0;
  } else if (++wait == patience) {
    stop = i;
    break;
  }
}
System.out.println(stop * bestEpoch);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Epoch 6 is the interesting one. Its loss, 825, is lower than the best of 830, but only by 5, and that is less than `D`. If `best` had moved to 825 anyway, the counter would have reset and training would have carried on.

One pass, so **O(n)**.
