# Guess the answer, then check it

## The idea

Trying every way to split the files is far too slow, so turn the question around. Instead of "what is the smallest possible biggest shard?", ask: **given a limit `X`, can the files be split into at most `K` shards of at most `X` bytes each?**

That question is easy to answer. Go through the files in order and fill the first GPU until the next file would go over `X`. Then start the next GPU and keep going. Count the GPUs you used. If you used at most `K`, the limit `X` works.

The check has a useful property: if some limit works, every bigger limit works too. So the answers look like `no no no yes yes yes`, and you can find the border with **binary search**, halving the range each time.

Where does the search start and end?

- The limit can't be smaller than the biggest single file, since that file has to go somewhere. So `low` is the biggest file.
- The limit never needs to be bigger than the sum of all the files, which fits everything on one GPU. So `high` is the sum.

Loop while `low < high`. Look at `mid = (low + high) / 2`. If `mid` works, the answer is `mid` or smaller, so set `high = mid`. If it doesn't, the answer is bigger, so set `low = mid + 1`. When the two meet, that is the answer.

## Tracing the example

Example 1: files `7 2 5 10 8` and 2 GPUs. So `low = 10` and `high = 32`.

| low | high | mid | Does `mid` fit? | Why                             |
| --- | ---- | --- | --------------- | ------------------------------- |
| 10  | 32   | 21  | yes             | `7 2 5` (14), then `10 8` (18)  |
| 10  | 21   | 15  | no              | `7 2 5`, `10`, `8` needs 3 GPUs |
| 16  | 21   | 18  | yes             | `7 2 5` (14), `10 8` (18)       |
| 16  | 18   | 17  | no              | `10 8` makes 18, so 3 GPUs      |
| 18  | 18   |     |                 | done                            |

The answer is `18`.

## The code

```java
static boolean fits(long[] files, int gpus, long limit) {
  int used = 1;
  long load = 0;
  for (long size : files) {
    if (load + size > limit) {
      used++;
      load = 0;
    }
    load += size;
  }
  return used <= gpus;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int gpus = in.nextInt();
  long[] files = in.tokens().mapToLong(Long::parseLong).toArray();
  long low = 0, high = 0;
  for (long size : files) {
    low = Math.max(low, size);
    high += size;
  }
  while (low < high) {
    long mid = (low + high) / 2;
    if (fits(files, gpus, mid)) high = mid;
    else low = mid + 1;
  }
  System.out.println(low);
}
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Use `long` for all sizes. The range can be about 10¹⁴ wide, but halving it takes under 50 steps, and each step is one pass over the files. That makes the total **O(n log S)**, where `S` is the sum of the sizes.
