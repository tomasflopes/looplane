# A window of K laps that starts over after a pit stop

## The idea

Checking every group of `K` laps and adding them up from scratch would repeat a lot of work. Instead, keep the total of the current group and update it as the group slides one lap forward. Add the new lap, and subtract the lap that has just fallen out of the group.

To know which lap falls out, store the laps of the current stint in an array. A pit stop `P` ends the stint: set the stint length and the running total back to zero and carry on.

After adding a lap, there are two cases:

- If the stint now has more than `K` laps, subtract the lap that is `K` places back.
- If the stint has at least `K` laps, the running total covers exactly `K` laps. Compare it with the best total so far.

Without the second check, a stint with only one or two laps would produce a "window" shorter than `K` and could win with a total that is too small.

## Tracing the example

Take example 1 with `K = 2`: `90000 85000 P 84000 86000 83000 P 99000`.

| Entry | Stint so far      | Window total                  | Counts?        |
| ----- | ----------------- | ----------------------------- | -------------- |
| 90000 | 90000             | 90000                         | no, only 1 lap |
| 85000 | 90000 85000       | 175000                        | yes, 175000    |
| `P`   | empty             | 0                             |                |
| 84000 | 84000             | 84000                         | no             |
| 86000 | 84000 86000       | 170000                        | yes, 170000    |
| 83000 | 84000 86000 83000 | 169000 (after dropping 84000) | yes, 169000    |
| `P`   | empty             | 0                             |                |
| 99000 | 99000             | 99000                         | no             |

The smallest counted total is 169000.

## The code

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
String[] entries = in.tokens().toArray(String[]::new);
int[] stintLaps = new int[entries.length];  // laps of the current stint
int length = 0;
long window = 0;
long best = Long.MAX_VALUE;
for (String entry : entries) {
  if (entry.equals("P")) {
    length = 0;
    window = 0;
    continue;
  }
  int lap = Integer.parseInt(entry);
  stintLaps[length] = lap;
  length++;
  window += lap;
  if (length > k) window -= stintLaps[length - 1 - k];
  if (length >= k) best = Math.min(best, window);
}
System.out.println(best);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

Totals can reach hundreds of millions, so the running total is a `long`. The best total starts at `Long.MAX_VALUE`.

Each lap is added once and removed at most once, so the work is **O(n)**. Adding up `K` laps again for every starting point would take **O(n × K)**, which is much slower on a long list.
