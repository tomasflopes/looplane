# Find the loop, then skip over it

## The idea

`K` is up to 10¹³, so you can't play that many songs one by one. But there are only a few songs, so autoplay must soon reach a song it has played before. From then on it repeats the same **loop** forever. The plays are a **tail**, played once, followed by a loop that repeats.

**Find the loop.** Follow autoplay from `S`. For each song, remember the number of the play where it first appeared, in `firstPlay`. Also record the song of each play in `order` and a running total of the seconds in `total`, where `total[i]` is the length of the first `i` plays. Stop when you reach a song that already has a play number. That play number is where the loop starts, so `tail = firstPlay[song]` and `loop = played - tail`.

If you reach `K` plays before any song repeats, answer directly from `order` and `total`.

**Skip ahead.** After the tail, `after = K - tail` plays remain. They make `laps = after / loop` full loops, plus `rest = after % loop` songs of one more. So:

- The seconds are `total[tail] + laps * loopSeconds + (total[tail + rest] - total[tail])`.
- The last song played is the one at position `tail + (rest + loop - 1) % loop` in `order`. When `rest` is 0, this is the final song of a loop, not the first.

## Tracing the example

Example 1: `S = 1`, `K = 11`. Autoplay goes 1 to 2 to 3 to 4 and then back to 2.

The walk stops at the second visit to song 2:

| Play | Song | Seconds | Total so far |
| ---- | ---- | ------- | ------------ |
| 0    | 1    | 100     | 100          |
| 1    | 2    | 200     | 300          |
| 2    | 3    | 150     | 450          |
| 3    | 4    | 50      | 500          |

Song 2 first played at play 1, so `tail = 1`. We have played 4 songs, so `loop = 3`, and one loop takes 500 - 100 = 400 seconds.

- `after = 11 - 1 = 10`, so `laps = 3` and `rest = 1`.
- The last song is at position `1 + (1 + 3 - 1) % 3 = 1`, which is song 2.
- The seconds are `100 + 3 * 400 + (300 - 100) = 1500`.

The answer is 2 × 1500 = `3000`.

## The code

```java
Scanner in = new Scanner(System.in);
int start = in.nextInt();
long k = in.nextLong();
long[] values = in.tokens().mapToLong(Long::parseLong).toArray();
int n = values.length / 2;      // two numbers for every song
int[] next = new int[n + 1];
long[] seconds = new long[n + 1];
for (int i = 1; i <= n; i++) {
  next[i] = (int) values[2 * i - 2];
  seconds[i] = values[2 * i - 1];
}

int[] firstPlay = new int[n + 1];
Arrays.fill(firstPlay, -1);
int[] order = new int[n + 1];
long[] total = new long[n + 2];
int played = 0, song = start;
while (firstPlay[song] < 0 && played < k) {
  firstPlay[song] = played;
  order[played] = song;
  total[played + 1] = total[played] + seconds[song];
  played++;
  song = next[song];
}

if (played >= k) {
  System.out.println(order[(int) k - 1] * total[(int) k]);
  return;
}
int tail = firstPlay[song];
int loop = played - tail;
long loopSeconds = total[played] - total[tail];
long after = k - tail;
long laps = after / loop;
int rest = (int) (after % loop);
int last = order[tail + (rest + loop - 1) % loop];
long sum = total[tail] + laps * loopSeconds + (total[tail + rest] - total[tail]);
System.out.println(last * sum);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

The walk visits each song at most once before the loop shows up, so it takes at most `n` steps, one per song, whatever `K` is. That is **O(n)** instead of **O(K)**.

`K` and the total are bigger than an `int`, so they are `long`. Example 3 is the early exit: with `K = 2` the walk reaches two plays before any song repeats.
