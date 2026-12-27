# Count paths on a grid

## The idea

Think of the score as a point on a grid. Put home goals on one axis and away goals on the other. Each goal is a single step: a home goal moves `h` up by 1 and an away goal moves `a` up by 1. A particular order of goals is then a **path** from 0-0 to the final score.

"Never behind" means the path never goes through a cell where `a > h`.

To count the paths, ask how the last goal was scored. To reach `h`-`a`, the last goal was either a home goal, coming from `(h - 1)`-`a`, or an away goal, coming from `h`-`(a - 1)`. So:

```text
ways[h][a] = ways[h - 1][a] + ways[h][a - 1]
```

The start is `ways[0][0] = 1`. Cells with `a > h` are forbidden, so they stay 0. Fill a 31 × 31 table once, row by row, and answer every match with a lookup. The input never has more than 30 goals for a team.

For the answer, go through the matches in order and replace the best only on a **strictly** larger count, so the earliest match wins ties.

## Tracing the example

Filling the first cells:

|       | a = 0 | a = 1     | a = 2     | a = 3     |
| ----- | ----- | --------- | --------- | --------- |
| h = 0 | 1     | forbidden | forbidden | forbidden |
| h = 1 | 1     | 1         | forbidden | forbidden |
| h = 2 | 1     | 2         | 2         | forbidden |
| h = 3 | 1     | 3         | 5         | 5         |

For example `ways[2][1] = ways[1][1] + ways[2][0] = 1 + 1 = 2`, matching the two orders `HHA` and `HAH` in the statement. And `ways[3][3] = 5`, the five orders listed in example 2.

In example 1, the scores 2-1, 1-2, 3-1 and 2-2 have 2, 0, 3 and 2 orders. Match 3 has the most, so the answer is 3 × 3 = `9`.

## The code

```java
long[][] ways = new long[31][31];
for (int h = 0; h <= 30; h++)
  for (int a = 0; a <= h; a++) {
    if (h == 0 && a == 0) ways[h][a] = 1;
    else ways[h][a] = (h > 0 ? ways[h - 1][a] : 0) + (a > 0 ? ways[h][a - 1] : 0);
  }

Scanner in = new Scanner(System.in);
int best = 0, i = 0;
long bestWays = -1;
while (in.hasNext()) {
  i++;
  String[] score = in.next().split("-");
  long w = ways[Integer.parseInt(score[0])][Integer.parseInt(score[1])];
  if (w > bestWays) {
    best = i;
    bestWays = w;
  }
}
System.out.println(best * bestWays);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

Listing all orders would take up to about 2⁶⁰ steps. The table needs only 31 × 31 cells, and the biggest value, about 3.8 × 10¹⁵, still fits in a `long`, even after multiplying it by the match number.
