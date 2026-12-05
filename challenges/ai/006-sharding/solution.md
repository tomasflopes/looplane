# Guess the answer, then check it

Turn the question around: given a size limit `X`, **can** the files be split into at most `K` shards of at most `X` bytes? That is easy to check greedily. Fill a GPU until the next file would go over `X`, then move on to a new GPU, and count the GPUs used.

If a limit works, every bigger limit works too. So **binary search** on `X`. The answer is at least the biggest file and at most the sum of all files. Halve that range until it is a single number.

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
  int n = in.nextInt(), gpus = in.nextInt();
  long[] files = new long[n];
  long low = 0, high = 0;
  for (int i = 0; i < n; i++) {
    files[i] = in.nextLong();
    low = Math.max(low, files[i]);
    high += files[i];
  }
  while (low < high) {
    long mid = (low + high) / 2;
    if (fits(files, gpus, mid)) high = mid;
    else low = mid + 1;
  }
  System.out.println(low);
}
```

Starting `low` at the biggest file matters: below it, a single file would not fit on any GPU. The range is up to about 10¹⁴ wide, but halving it takes under 50 steps, each one pass over the files: **O(n log S)**.
