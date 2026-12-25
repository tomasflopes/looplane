# Head to Head

In a [**round-robin**](https://en.wikipedia.org/wiki/Round-robin_tournament) tournament, every team plays every other team exactly once. All the scores are stored in one grid. The number in row `i`, column `j` is how many goals team `i` scored **against** team `j` in their match. So to read the match between teams `i` and `j`, look at two cells: `grid[i][j]` is team `i`'s goals and `grid[j][i]` is team `j`'s goals. The [diagonal](https://en.wikipedia.org/wiki/Main_diagonal) is always 0, because no team plays itself.

For example, in this grid:

```text
0 2 1
2 0 0
1 3 0
```

Teams 1 and 2 drew 2-2 (row 1, column 2 and row 2, column 1). Teams 2 and 3 played 0-3 (row 2, column 3 and row 3, column 2).

A win is worth [3 points](https://en.wikipedia.org/wiki/Three_points_for_a_win), a draw 1 and a loss 0. The champion is found with these rules, one after another:

1. More points.
2. Better [goal difference](https://en.wikipedia.org/wiki/Goal_difference): goals scored minus goals conceded.
3. More goals scored.
4. The lower team number.

Teams are numbered from 1.

## Input

The first line says how many teams there are. Each line after that is one row of the grid.

## Output

Three numbers separated by spaces: the champion, its points and how many of its matches were draws.

## Example 1

```text
4
0 1 0 1
1 0 0 2
0 1 0 1
1 3 1 0
```

The six matches are:

| Match           | Score | Result      |
| --------------- | ----- | ----------- |
| team 1 v team 2 | 1-1   | draw        |
| team 1 v team 3 | 0-0   | draw        |
| team 1 v team 4 | 1-1   | draw        |
| team 2 v team 3 | 0-1   | team 3 wins |
| team 2 v team 4 | 2-3   | team 4 wins |
| team 3 v team 4 | 1-1   | draw        |

Teams 3 and 4 both end on 5 points with a goal difference of +1. Team 4 scored 5 goals and team 3 only 2, so team 4 is champion, with 2 draws. The answer is `4 5 2`.

## Example 2

```text
3
0 2 1
2 0 0
1 3 0
```

Team 1 drew 2-2 with team 2 and 1-1 with team 3. Team 3 beat team 2 3-0. Team 3 has 4 points (a win and a draw), team 1 has 2 and team 2 has 1. The answer is `3 4 1`.
