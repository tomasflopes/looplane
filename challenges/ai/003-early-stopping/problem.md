# Early Stopping

Training a model for too long wastes time and can make it worse. A common rule, called **early stopping**, ends training once the model stops improving. It uses a number called the **patience**, `P`:

- Keep track of the **best** (lowest) validation loss so far.
- After each epoch, if its loss is **strictly lower** than the best, it becomes the new best and the waiting counter goes back to 0.
- Otherwise, the waiting counter goes up by 1. When it reaches `P`, training **stops** after this epoch.

On which epoch does training stop? Epochs are numbered from **1**. If the counter never reaches `P`, training runs to the end, so submit the last epoch number.

Your input has three lines: the patience `P`, the number of epochs, and the validation loss of every epoch (multiplied by 1000).

Example input:

```text
2
7
900 800 820 790 795 800 780
```

Epochs 1, 2 and 4 set a new best. Epoch 3 does not, but epoch 4 resets the counter. Epochs 5 and 6 do not improve on 790, so the counter reaches 2 at epoch 6 and training stops there. The epoch 7 result is never seen. The answer is `6`.
