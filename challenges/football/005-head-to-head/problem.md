# Head to Head

In a small tournament, every team played every other team **exactly once**. The results are stored in a square grid called `goals`: the value in row `i`, column `j` is how many goals team `i` scored **against** team `j`. The diagonal is always 0, because no team plays itself.

So the match between teams `i` and `j` appears **twice** in the grid: team `i`'s goals are in row `i`, column `j`, and team `j`'s goals are in row `j`, column `i`. Make sure you count each match only once.

A win is worth **3 points**, a draw **1** and a loss **0**. Find the team with the most points. Teams are numbered from **1**, and if there is a tie, submit the lower number.

The first line of your input is the number of teams `N`. Each of the next `N` lines is one row of the grid.

Example input:

```text
3
0 2 1
1 0 3
1 0 0
```

Team 1 beat team 2 by 2–1 and drew with team 3, 1–1. Team 2 beat team 3, 3–0. That gives 4, 3 and 1 points. The answer is `1`.
