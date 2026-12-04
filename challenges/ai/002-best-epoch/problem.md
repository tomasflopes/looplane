# The Best Epoch

When a model is trained, it goes through the training data many times. Each pass is an **epoch**. After every epoch, the model is tested on data it has never seen, and the result is its **validation loss**: the lower, the better.

Loss usually falls for a while and then starts rising again, when the model begins memorising the training data instead of learning from it. Engineers keep the model from the epoch with the **lowest** validation loss.

Find that epoch. Epochs are numbered from **1**. If several epochs share the lowest loss, submit the **first** of them.

The first line of your input is how many epochs follow. The second line has the validation loss of each epoch, multiplied by 1000 so that every value is a whole number.

Example input:

```text
6
900 750 640 655 640 700
```

The lowest loss is 640, first reached in epoch 3. The answer is `3`.
