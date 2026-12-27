# Count where each run of clipping starts

## The idea

Keep `run`, the length of the current run of clipped samples.

- A sample is clipped when its size is at least the limit: `Math.abs(sample) >= limit`. `Math.abs` removes the sign, so `-130` is as loud as `130`.
- A clipped sample makes the run one longer. If the run has just become 1, a **new event** has started, so count it. Keep the longest run seen.
- A sample that isn't clipped sets `run = 0`.

An event can switch between positive and negative and still be one event, which is why the sign is ignored rather than checked.

## Tracing the example

Example 2 has `L = 50` and samples `-50 50 49 -60 0 70`.

| Sample | Clipped? | run | events | longest |
| ------ | -------- | --- | ------ | ------- |
| -50    | yes      | 1   | 1      | 1       |
| 50     | yes      | 2   | 1      | 2       |
| 49     | no       | 0   | 1      | 2       |
| -60    | yes      | 1   | 2      | 2       |
| 0      | no       | 0   | 2      | 2       |
| 70     | yes      | 1   | 3      | 2       |

The answer is 3 × 2 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
int limit = in.nextInt();
int events = 0, longest = 0, run = 0;
while (in.hasNextInt()) {
  int sample = in.nextInt();
  if (Math.abs(sample) >= limit) {
    run++;
    if (run == 1) events++;
    longest = Math.max(longest, run);
  } else {
    run = 0;
  }
}
System.out.println(events * longest);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Two ways to go wrong: testing only `sample >= limit`, which misses the negative side, and counting every clipped sample, which counts each event many times.

One pass over the samples is **O(n)**.
