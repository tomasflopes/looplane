# Convert to seconds and compare neighbours

## The idea

Turn every time into seconds with `hours * 3600 + minutes * 60 + seconds`. Then the gap between two messages is just a subtraction.

Walk through the messages and keep the previous message's time. For every message after the first, the silence that just ended is `time - previous`. If it is **strictly** longer than the longest so far, remember its length and its start (`previous`). A strict comparison keeps the earliest silence on a tie.

The longest starts at `-1`, so even a gap of 0 seconds replaces it.

The answer is the length times the start. It can be bigger than an `int` holds, so multiply as `long`.

## Tracing the example

Example 1, in seconds: `10 60 90 300`.

| Message | Time | Silence just ended | Longest so far   |
| ------- | ---- | ------------------ | ---------------- |
| 1       | 10   |                    | none             |
| 2       | 60   | 50                 | 50, began at 10  |
| 3       | 90   | 30                 | 50, began at 10  |
| 4       | 300  | 210                | 210, began at 90 |

The longest silence is 210 seconds and it began at 90, so the answer is 210 × 90 = `18900`.

## The code

```java
Scanner in = new Scanner(System.in);
int previous = -1, longest = -1, began = 0;
while (in.hasNext()) {
  String[] part = in.next().split(":");
  int time = Integer.parseInt(part[0]) * 3600
      + Integer.parseInt(part[1]) * 60
      + Integer.parseInt(part[2]);
  if (previous >= 0 && time - previous > longest) {
    longest = time - previous;
    began = previous;
  }
  previous = time;
}
System.out.println((long) longest * began);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The first message has nothing before it, so `previous` starts at `-1` and the `previous >= 0` test keeps that message from producing a silence. Using `>` and not `>=` is what picks the earliest silence in example 3. Every message is read once: **O(n)** time.
