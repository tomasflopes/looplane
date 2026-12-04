# Early Stopping

Training a model for too long makes it memorise its data instead of learning from it. **Early stopping** watches the validation loss after each epoch and stops training once it stops improving.

It has two settings: the **patience** `P` and the **minimum improvement** `D`.

- The **best loss** starts as the loss of epoch 1.
- An epoch **improves** only if its loss is lower than the best loss by **more than** `D`. Then it becomes the new best loss.
- An epoch that does not improve adds 1 to a counter. An improving epoch resets the counter to 0.
- Training **stops** at the epoch where the counter reaches `P`. If that never happens, training runs to the last epoch.

Watch out: an epoch can be a little lower than the best loss without improving. It still adds 1 to the counter, and it does **not** become the best loss.

Your input starts with `P` and `D`, then the number of epochs, then the validation losses in order. Submit two numbers: the epoch where training stopped, and the epoch with the best loss at that moment. Epochs are numbered from 1.

Example input:

```text
2 0.010
7
0.900 0.850 0.845 0.830 0.835 0.825 0.821
```

- Epoch 2 improves by 0.050, so the best loss is 0.850.
- Epoch 3 is only 0.005 lower: the counter goes to 1.
- Epoch 4 improves by 0.020: the best loss is 0.830 and the counter is back to 0.
- Epoch 5 is higher: the counter goes to 1.
- Epoch 6 is only 0.005 lower: the counter reaches 2 and training stops.

The answer is `6 4`.
