# Early Stopping

If you train a model for too long, it starts [memorising its training data](https://en.wikipedia.org/wiki/Overfitting) instead of learning general patterns and it gets worse on new data. [**Early stopping**](https://en.wikipedia.org/wiki/Early_stopping) guards against this: after every [epoch](https://developers.google.com/machine-learning/glossary#epoch) it checks the [validation loss](https://developers.google.com/machine-learning/glossary#validation-loss) and once the loss stops improving for a while, it stops training.

It has two settings:

- the **minimum improvement** `D`: how much lower the loss must get to count as real progress, and
- the **patience** `P`: how many epochs in a row without progress it will put up with.

It works like this:

- The **best loss** starts as the loss of epoch 1 and a counter starts at 0.
- For each later epoch, if its loss is lower than the best loss by **more than** `D`, that's an improvement. The epoch's loss becomes the new best loss and the counter goes back to 0.
- Otherwise, the counter goes up by 1.
- Training stops at the epoch where the counter reaches `P`. If that never happens, it runs to the last epoch.

Watch out for epochs that are a little better, but not by more than `D`. They are not an improvement: the counter still goes up and the best loss stays where it was.

## Input

The first line has `P` and `D`. The second line says how many epochs there are and the third has the validation losses in order.

## Output

Two numbers separated by a space: the epoch where training stopped and the epoch that had the best loss at that point. Epochs are numbered from 1.

## Example 1

```text
2 0.010
7
0.900 0.850 0.845 0.830 0.835 0.825 0.821
```

| Epoch | Loss  | Better than the best by | Improvement? | Best loss | Counter |
| ----- | ----- | ----------------------- | ------------ | --------- | ------- |
| 1     | 0.900 |                         |              | 0.900     | 0       |
| 2     | 0.850 | 0.050                   | yes          | 0.850     | 0       |
| 3     | 0.845 | 0.005                   | no           | 0.850     | 1       |
| 4     | 0.830 | 0.020                   | yes          | 0.830     | 0       |
| 5     | 0.835 | worse                   | no           | 0.830     | 1       |
| 6     | 0.825 | 0.005                   | no           | 0.830     | 2       |

The counter reaches 2 at epoch 6, so training stops there. The best loss came from epoch 4. The answer is `6 4`.

## Example 2

```text
3 0.000
7
0.500 0.400 0.400 0.390 0.395 0.392 0.391
```

With `D` at 0, any drop is an improvement, but equal is not. Epoch 2 improves. Epoch 3 only equals it, so the counter goes to 1. Epoch 4 improves and resets it. Epochs 5, 6 and 7 are all above 0.390, so the counter climbs to 3 at epoch 7. The answer is `7 4`.

## Example 3

```text
5 0.010
3
0.900 0.800 0.700
```

Every epoch improves, so training never stops early and runs to epoch 3. The answer is `3 3`.
