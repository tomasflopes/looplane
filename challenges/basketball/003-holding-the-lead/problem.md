# Holding the Lead

A basketball game has 4 quarters of 12 minutes each. The [game clock](https://en.wikipedia.org/wiki/Rules_of_basketball) counts **down** in every quarter, from `12:00` to `00:00` and then starts again at `12:00` for the next quarter. So `12:00` in quarter 2 is the moment quarter 2 starts and `00:00` in quarter 4 is the final buzzer. The score starts at 0-0.

You have the play-by-play: every basket of the game, in order. Use it to work out two things.

1. **How many seconds the home team was ahead.** Only count the time when the home team had strictly more points. While the score is tied, nobody is ahead.
2. **How many lead changes there were.** A lead change is when a team goes ahead after the other team was the last one to lead. Ties in between don't matter: if the away team leads, the game is tied and then the home team goes ahead, that is one lead change. The first team to go ahead in the game isn't a change.

## Turning the clock into seconds

It's much easier to work with the time since the game started. Quarter `q` ends `q × 720` seconds into the game and the clock shows how much of it is left, so:

```text
seconds since tip-off = q × 720 − (minutes × 60 + seconds)
```

For example, `2 11:00` is 2 × 720 − 660 = 780 seconds into the game.

## Input

The first line says how many baskets there are. Each line after that is one basket: the quarter, the clock as `MM:SS`, the team that scored (`H` for home, `A` for away) and the points. Several baskets can happen at the same moment. The game ends at `00:00` in the 4th quarter.

## Output

Two numbers separated by a space: the seconds the home team led, then the number of lead changes.

## Example 1

```text
5
1 11:30 H 2
1 10:00 A 3
1 05:00 H 1
2 11:00 H 2
4 00:30 A 2
```

| Basket      | Seconds since tip-off | Score after | Leader               |
| ----------- | --------------------- | ----------- | -------------------- |
| 1 11:30 H 2 | 30                    | 2-0         | home                 |
| 1 10:00 A 3 | 120                   | 2-3         | away (lead change 1) |
| 1 05:00 H 1 | 420                   | 3-3         | tied                 |
| 2 11:00 H 2 | 780                   | 5-3         | home (lead change 2) |
| 4 00:30 A 2 | 2850                  | 5-5         | tied                 |

The home team leads from 30 to 120 (90 seconds) and from 780 to 2850 (2070 seconds). After the last basket the game is tied until the end. That's 2160 seconds. The answer is `2160 2`.

## Example 2

```text
4
1 12:00 A 2
1 06:00 H 3
3 00:00 A 1
4 12:00 H 2
```

- `1 12:00` is the very start of the game. The away team leads 0-2.
- At 360 seconds the home team goes ahead 3-2. Lead change 1.
- `3 00:00` is the end of quarter 3, 2160 seconds in. The game is tied 3-3.
- `4 12:00` is the start of quarter 4, which is the same moment. The home team goes ahead 5-3. It was the last team to lead, so this is not a lead change.

The home team leads from 360 to 2160 and from 2160 to the end at 2880. That's 2520 seconds. The answer is `2520 1`.
