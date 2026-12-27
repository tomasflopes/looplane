# Remember where each song was last played

## The idea

Song numbers are small, so an array of size `S + 1` can store, for every song, the position of its **last play**. Start it at `-1`, meaning "never played".

**Repeats.** A play is a repeat if its song already has a last position that isn't `-1`.

**The longest fresh stretch.** Think of a window of plays that ends at the current play and starts at `start`, with no song twice inside it. When a new play arrives, there are two cases:

- The song was last played **before** the window started, or never. Then it is not a repeat inside the window, and the window just gets one longer.
- The song was last played **inside** the window (`last[song] >= start`). The window must now begin just after that earlier play, so `start = last[song] + 1`.

After handling a play, record `last[song] = i` and check the window length `i - start + 1` against the longest so far.

## Tracing the example

Example 1: plays `1 2 3 1 4 5 2 3`, so positions 0 to 7.

| Play | Song | Repeat? | start | Window    | Length |
| ---- | ---- | ------- | ----- | --------- | ------ |
| 0    | 1    | no      | 0     | 1         | 1      |
| 1    | 2    | no      | 0     | 1 2       | 2      |
| 2    | 3    | no      | 0     | 1 2 3     | 3      |
| 3    | 1    | yes     | 1     | 2 3 1     | 3      |
| 4    | 4    | no      | 1     | 2 3 1 4   | 4      |
| 5    | 5    | no      | 1     | 2 3 1 4 5 | 5      |
| 6    | 2    | yes     | 2     | 3 1 4 5 2 | 5      |
| 7    | 3    | yes     | 3     | 1 4 5 2 3 | 5      |

There are 3 repeats and the longest window is 5. The answer is 3 × 5 = `15`.

## The code

```java
Scanner in = new Scanner(System.in);
int S = in.nextInt();
int[] plays = in.tokens().mapToInt(Integer::parseInt).toArray();
int[] last = new int[S + 1];
Arrays.fill(last, -1);
int repeats = 0, longest = 0, start = 0;
for (int i = 0; i < plays.length; i++) {
  int song = plays[i];
  if (last[song] >= 0) repeats++;
  if (last[song] >= start) start = last[song] + 1;
  last[song] = i;
  longest = Math.max(longest, i - start + 1);
}
System.out.println(repeats * longest);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

The check `last[song] >= start` matters. If a song was last played before the window began, moving `start` back to it would shrink the window by mistake.

Comparing every pair of plays would take **O(n²)**. This is a single pass, so **O(n)**.
