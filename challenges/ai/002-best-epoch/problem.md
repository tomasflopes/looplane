# The Best Epoch

A model is trained in rounds called **epochs**. After each epoch, two losses are measured: the **training loss** (how well the model fits the data it learns from) and the **validation loss** (how well it does on data it has never seen). Lower is better for both.

You saved a checkpoint after every epoch and can only keep one. Pick it with these rules:

1. Keep the epoch with the **lowest validation loss**.
2. If several epochs share that validation loss, keep the one with the **lower training loss**.
3. If they still tie, keep the **earliest** of them.

Your input starts with the number of epochs. Each line after that is one epoch, in order: its training loss and its validation loss, as decimals. Epochs are numbered from 1. Submit the number of the epoch to keep.

Example input:

```text
6
0.950 0.91
0.700 0.62
0.640 0.58
0.610 0.58
0.590 0.60
0.610 0.58
```

Epochs 3, 4 and 6 share the lowest validation loss, 0.58. Epochs 4 and 6 have the lower training loss, 0.610, and epoch 4 comes first. The answer is `4`.
