# A window that only holds accepted requests

## The idea

Start by turning each `HH:MM:SS` into seconds since midnight, so that comparing times is just comparing numbers.

The rule only cares about **accepted** requests in the last 60 seconds. So keep an array `accepted` of the accepted times, in order. A rejected request is never stored, which is exactly the rule "rejected requests don't count".

An index `start` marks the oldest accepted request that still counts. For each new request at time `t`:

1. Move `start` forward while the request at `start` is 60 or more seconds old (`t - accepted[start] >= 60`). Exactly 60 seconds old no longer counts.
2. The number of accepted requests still in the window is `count - start`. If it is less than `K`, accept the request and store it. Otherwise it is rejected.

Requests in the same second have the same `t`, so they are all in the window, as the statement says.

## Tracing the example

Example 1 has `K = 2`.

| Request  | Window of accepted requests                                            | In window | Result   |
| -------- | ---------------------------------------------------------------------- | --------- | -------- |
| 10:00:00 | empty                                                                  | 0         | accepted |
| 10:00:10 | 10:00:00                                                               | 1         | accepted |
| 10:00:20 | 10:00:00, 10:00:10                                                     | 2         | rejected |
| 10:00:59 | 10:00:00 (59 s old), 10:00:10                                          | 2         | rejected |
| 10:01:00 | 10:00:00 is exactly 60 s old, so `start` moves past it; 10:00:10 stays | 1         | accepted |
| 10:01:05 | 10:00:10, 10:01:00                                                     | 2         | rejected |

Three requests were rejected.

## The code

```java
static int seconds(String time) {
  String[] p = time.split(":");
  return Integer.parseInt(p[0]) * 3600 + Integer.parseInt(p[1]) * 60
      + Integer.parseInt(p[2]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int limit = in.nextInt();
  String[] times = in.tokens().toArray(String[]::new);
  int n = times.length;
  int[] accepted = new int[n];
  int count = 0, start = 0, rejected = 0;
  for (int i = 0; i < n; i++) {
    int t = seconds(times[i]);
    while (start < count && t - accepted[start] >= 60) start++;
    if (count - start < limit) {
      accepted[count++] = t;
    } else {
      rejected++;
    }
  }
  System.out.println(rejected);
}
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

`start` only moves forward and never past `count`, so the `while` loop looks like a loop inside a loop but does **O(n)** work in total. Each request enters the window once and leaves it once.
