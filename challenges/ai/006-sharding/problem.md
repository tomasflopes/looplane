# Sharding the Dataset

A training dataset is stored as `n` files, in a fixed order. You have `K` GPUs. Each GPU gets one **shard**: a run of **consecutive** files. Every file goes to exactly one GPU, and the order cannot change.

A GPU's work is the total size of its shard, in bytes. Training waits for the slowest GPU, so split the files to make the **largest shard as small as possible**. Submit that size. A GPU may be left with no files if that helps.

Your input starts with `n` and `K`, then the file sizes.

There are 300 to 500 files and up to 40 GPUs.

Example input:

```text
5 2
7 2 5 10 8
```

Splitting as `7 2 5` and `10 8` gives shards of 14 and 18. No split does better than 18. The answer is `18`.
