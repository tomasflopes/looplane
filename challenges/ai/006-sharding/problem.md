# Sharding the Dataset

You're training a model on several [GPUs](https://en.wikipedia.org/wiki/Graphics_processing_unit) at once. The [dataset](https://en.wikipedia.org/wiki/Data_set) is stored as `n` files in a fixed order and you have `K` GPUs. Each GPU gets one [**shard**](https://en.wikipedia.org/wiki/Shard_%28database_architecture%29): a run of consecutive files from the list. Every file goes to exactly one GPU and you can't reorder the files.

A GPU's workload is the total size of the files in its shard. Training is only as fast as the busiest GPU, so you want to split the files so that the **largest shard is as small as possible**. You don't have to use every GPU.

For example, with files `7 2 5 10 8` and 2 GPUs, some possible splits are:

| GPU 1      | GPU 2      | Largest shard |
| ---------- | ---------- | ------------- |
| `7`        | `2 5 10 8` | 25            |
| `7 2`      | `5 10 8`   | 23            |
| `7 2 5`    | `10 8`     | 18            |
| `7 2 5 10` | `8`        | 24            |

The best is 18.

## Input

The first line has `n` and `K`. The second line has the file sizes in [bytes](https://en.wikipedia.org/wiki/Byte), in order. Sizes can be large, so use a [`long`](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html).

## Output

The size of the largest shard in the best split.

## Example 1

```text
5 2
7 2 5 10 8
```

As the table shows, the best split is `7 2 5` and `10 8`. The answer is `18`.

## Example 2

```text
6 3
10 1 1 1 10 10
```

The two 10s at the end can't share a GPU without making a shard of 20 and the first 10 needs a GPU too. One of the best splits is `10 1 1`, `1 10` and `10`, with shards of 12, 11 and 10. Nothing gets the largest shard below 12. The answer is `12`.
