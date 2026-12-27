# Form Guide

Pundits love to talk about a team's **form**: how many points it took from its last 10 matches. A win is worth [3 points](https://en.wikipedia.org/wiki/Three_points_for_a_win), a draw 1 and a loss 0.

You have a club's results over many seasons as one long string: `W` for a win, `D` for a draw and `L` for a loss. A `-` is a match that was **postponed**. It was never played, so it's skipped completely and isn't one of the 10 matches.

Look at every group of 10 consecutive **played** matches: matches 1 to 10, then 2 to 11, then 3 to 12 and so on. What was the club's best form and what was its worst?

## Input

One line with the results. There are always at least 10 played matches.

## Output

100 × the highest form + the lowest form.

## Example 1

```text
WWWDL-LWDWL-DWWW
```

Without the postponed matches there are 14 played matches. As points:

```text
3 3 3 1 0 0 3 1 3 0 1 3 3 3
```

| Matches | Points |
| ------- | ------ |
| 1 to 10 | 17     |
| 2 to 11 | 15     |
| 3 to 12 | 15     |
| 4 to 13 | 15     |
| 5 to 14 | 17     |

The answer is 100 × 17 + 15 = `1715`.

## Example 2

```text
LLLLLLLLLL-WWW
```

The first 10 played matches are all losses, so the form starts at 0. Each win then replaces one of the losses: 3, then 6, then 9. The answer is 100 × 9 + 0 = `900`.
