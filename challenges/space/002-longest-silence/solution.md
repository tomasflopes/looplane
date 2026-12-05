# Convert to seconds and compare neighbours

## The idea

Turn every time into seconds with `hours * 3600 + minutes * 60 + seconds`. Then the gap between two messages is just a subtraction.

Walk through the messages and keep the previous message's time. For every message after the first, the silence that just ended is `time - previous`. If it is **strictly** longer than the longest so far, remember its length and its start (`previous`). A strict comparison keeps the earliest silence on a tie.

The longest starts at `-1`, so even a gap of 0 seconds replaces it.

To print the start time, split the seconds back up: `seconds / 3600` hours, `seconds / 60 % 60` minutes and `seconds % 60` seconds. `printf` with `%02d` pads each part with a zero.

## Tracing the example

Example 1, in seconds: `10 60 90 300`.

| Message | Time | Silence just ended | Longest so far   |
| ------- | ---- | ------------------ | ---------------- |
| 1       | 10   |                    | none             |
| 2       | 60   | 50                 | 50, began at 10  |
| 3       | 90   | 30                 | 50, began at 10  |
| 4       | 300  | 210                | 210, began at 90 |

90 seconds is 0 hours, 1 minute and 30 seconds, so the answer is `210 00:01:30`.

## The code

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int previous = 0, longest = -1, began = 0;
for (int i = 0; i < n; i++) {
  String[] part = in.next().split(":");
  int time = Integer.parseInt(part[0]) * 3600
      + Integer.parseInt(part[1]) * 60
      + Integer.parseInt(part[2]);
  if (i > 0 && time - previous > longest) {
    longest = time - previous;
    began = previous;
  }
  previous = time;
}
System.out.printf("%d %02d:%02d:%02d%n", longest, began / 3600, began / 60 % 60, began % 60);
```

## Worth knowing

The first message has nothing before it, so the `i > 0` test keeps it from producing a silence. Using `>` and not `>=` is what picks the earliest silence in example 3. Every message is read once: **O(n)** time.
