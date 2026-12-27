# One pass with a two-level comparison

## The idea

Remember the best epoch seen so far, together with its two losses. A new epoch replaces it only when it is **strictly** better, which means one of these:

- its validation loss is lower, or
- its validation loss is the same and its training loss is lower.

If both losses are the same, the new epoch does not replace the old one. That is how rule 3 (the earliest epoch wins) works without any extra code. If you wrote `<=` instead, the **last** of the tied epochs would win.

The losses are decimals, and comparing decimals with `==` can fail because of tiny rounding errors. Avoid that by converting every loss to a whole number of thousandths straight away: `Math.round(value * 1000)`. Then all comparisons are between whole numbers.

## Tracing the example

Example 1, in thousandths:

| Epoch | Train | Validation | Replaces the best?                   |
| ----- | ----- | ---------- | ------------------------------------ |
| 1     | 950   | 910        | yes, first epoch                     |
| 2     | 700   | 620        | yes, 620 < 910                       |
| 3     | 640   | 580        | yes, 580 < 620                       |
| 4     | 610   | 580        | yes, same validation, lower training |
| 5     | 590   | 600        | no, validation is higher             |
| 6     | 610   | 580        | no, a full tie with epoch 4          |

The answer is `4`.

## The code

```java
Scanner in = new Scanner(System.in);
int best = 0, i = 0;
long bestVal = Long.MAX_VALUE, bestTrain = Long.MAX_VALUE;
while (in.hasNextDouble()) {
  i++;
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

`hasNextDouble()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Notice epoch 5: it has the lowest training loss of all, but it loses on validation. The validation loss is the one that matters, since it shows how the model does on data it has not seen.

One pass gives **O(n)** time.
