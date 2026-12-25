# The Best Epoch

A [machine learning](https://en.wikipedia.org/wiki/Machine_learning) model learns in rounds. Each round, called an [**epoch**](https://developers.google.com/machine-learning/glossary#epoch), it goes through all its [training data](https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets) once and adjusts itself a little. After each epoch two numbers are measured and for both of them lower is better:

- The [**training loss**](https://developers.google.com/machine-learning/glossary#training-loss): how badly the model does on the data it learns from.
- The [**validation loss**](https://developers.google.com/machine-learning/glossary#validation-loss): how badly it does on data it has never seen. This is the one that really matters, because it shows how the model will do in real use.

You saved a copy of the model, called a [**checkpoint**](https://developers.google.com/machine-learning/glossary#checkpoint), after every epoch, but you can only keep one. Pick it with these rules:

1. Keep the epoch with the lowest validation loss.
2. If several epochs share that validation loss, keep the one with the lower training loss.
3. If they are still tied, keep the earliest one.

## Input

The first line says how many epochs there are. Each line after that is one epoch, in order: its training loss and its validation loss, as decimals. Epochs are numbered from 1.

## Output

The number of the epoch to keep.

## Example 1

```text
6
0.950 0.91
0.700 0.62
0.640 0.58
0.610 0.58
0.590 0.60
0.610 0.58
```

The lowest validation loss is 0.58, shared by epochs 3, 4 and 6. Of those, epochs 4 and 6 have the lowest training loss, 0.610. They are still tied, so we keep the earlier one. The answer is `4`.

## Example 2

```text
4
0.500 0.40
0.450 0.40
0.450 0.40
0.300 0.41
```

Epoch 4 has by far the lowest training loss, but its validation loss is worse, so it's out. Epochs 1 to 3 share 0.40. Epochs 2 and 3 tie on training loss and epoch 2 comes first. The answer is `2`.
