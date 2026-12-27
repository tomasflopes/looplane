# Turn the clock into elapsed seconds

## The idea

A countdown clock is awkward to subtract, so convert each basket into the **number of seconds since the game started**:

```text
elapsed = q * 720 - (minutes * 60 + seconds)
```

Quarter `q` ends `q * 720` seconds in, and the clock shows how much of the quarter is still left.

Now think of the game as a series of stretches between baskets. The score doesn't change during a stretch. So, when the next basket arrives at time `t`:

1. If the home team is ahead **before** applying the basket, add `t - since` to the lead time, where `since` is the time of the previous basket.
2. Set `since = t` and apply the basket to the score.
3. Work out who leads now: `H`, `A` or nobody (a tie).

After the last basket, the score stays the same until the end of the game at 2880 seconds. If the home team is ahead then, add `2880 - since`.

**Lead changes.** Remember the last team that led, `lastLeader`, and don't touch it when the game is tied. When a team leads who is not `lastLeader`, a different team has taken the lead. Count it as a change only if there was a previous leader, since the first lead of the game is not a change.

## Tracing the example

Example 1:

| Basket      | Elapsed | Home led in the stretch before? | Score | Leader | Change?          |
| ----------- | ------- | ------------------------------- | ----- | ------ | ---------------- |
| 1 11:30 H 2 | 30      | no, 0-0                         | 2-0   | H      | no, first leader |
| 1 10:00 A 3 | 120     | yes, +90 s                      | 2-3   | A      | yes, 1           |
| 1 05:00 H 1 | 420     | no                              | 3-3   | none   |                  |
| 2 11:00 H 2 | 780     | no, tied                        | 5-3   | H      | yes, 2           |
| 4 00:30 A 2 | 2850    | yes, +2070 s                    | 5-5   | none   |                  |

After the last basket the game is tied, so nothing more is added. The home team led for 90 + 2070 = 2160 seconds. The answer is 2160 × 2 = `4320`.

## The code

```java
Scanner in = new Scanner(System.in);
int home = 0, away = 0, since = 0, led = 0, changes = 0;
char lastLeader = ' ';
while (in.hasNext()) {
  int q = in.nextInt();
  String[] clock = in.next().split(":");
  char team = in.next().charAt(0);
  int points = in.nextInt();
  int t = q * 720 - (Integer.parseInt(clock[0]) * 60 + Integer.parseInt(clock[1]));

  if (home > away) led += t - since;
  since = t;
  if (team == 'H') home += points; else away += points;

  char leader = home > away ? 'H' : away > home ? 'A' : ' ';
  if (leader != ' ' && leader != lastLeader) {
    if (lastLeader != ' ') changes++;
    lastLeader = leader;
  }
}
if (home > away) led += 2880 - since;
System.out.println(led * changes);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The most common bug is forgetting the stretch after the last basket. Example 2 needs it: the home team is ahead when the final basket is scored at the start of quarter 4, and stays ahead until the buzzer.

Two baskets at the same moment have `t - since = 0`, so the stretch between them adds nothing. It all works with no special case, in **O(n)** time.
