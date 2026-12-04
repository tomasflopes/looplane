# Holding the Lead

A basketball game has **4 quarters of 12 minutes**. The game clock **counts down** in each quarter, from `12:00` to `00:00`. The game starts at 0–0.

You have the play-by-play: every basket, in order. From it, work out two things:

1. **How many seconds** of the game the **home** team was strictly ahead. A tied score does not count.
2. **How many lead changes** there were. A lead change happens when a team goes ahead and the last team to lead was the **other** team. A tie in between does not change this: if the away team leads, the score is tied, then the home team goes ahead, that is still one lead change. The very first lead is not a change.

Your input starts with the number of baskets. Each line after that is one basket: the quarter, the clock when it was scored as `MM:SS`, the team (`H` for home, `A` for away), and the points. Several baskets can share a time. The game ends at `00:00` of the 4th quarter.

Example input:

```text
5
1 11:30 H 2
1 10:00 A 3
1 05:00 H 1
2 11:00 H 2
4 00:30 A 2
```

- The home team leads 2–0 from 0:30 into the game until the away team goes ahead 3–2 at 2:00. That is 90 seconds, and the first lead change.
- The score is tied 3–3 from 7:00.
- The home team goes ahead 5–3 at 1:00 into the 2nd quarter, which is 13:00 into the game. That is the second lead change.
- The away team ties it 5–5 with 30 seconds left, 47:30 into the game. The home team led for another 34:30, or 2,070 seconds.

The answer is `2160 2`.
