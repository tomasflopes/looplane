# Find the loop, then skip it

Follow autoplay from `S` one song at a time. There are only so many songs, so sooner or later a song comes back. From then on the same **loop** repeats forever. The plays are always a **tail** that is played once, followed by a loop that repeats.

You find the loop by remembering, for each song, **which play it first appeared at**. Song numbers are small, so an array does the job. The first time you reach a song that already has a play number, the loop starts at that play.

Keep a second array of running totals: `total[i]` is the seconds of the first `i` plays. Then the rest is arithmetic:

- `after = K − tail` plays happen after the tail.
- `laps = after / loop` full loops, and `rest = after % loop` songs into one more.
- The seconds are `total[tail] + laps × loopSeconds + (total[tail + rest] − total[tail])`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt(), start = in.nextInt();
long k = in.nextLong();
int[] next = new int[n + 1];
long[] seconds = new long[n + 1];
for (int i = 1; i <= n; i++) {
  next[i] = in.nextInt();
  seconds[i] = in.nextLong();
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
  System.out.println(order[(int) k - 1] + " " + total[(int) k]);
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
System.out.println(last + " " + sum);
```

The walk visits each song at most once before the loop shows up, so it takes at most `n` steps, whatever `K` is. That is **O(n)** instead of **O(K)**.

Two details: when `rest` is 0, the last play is the **end** of a loop, which the `(rest + loop − 1) % loop` handles. And `K` and the total need a `long`.
