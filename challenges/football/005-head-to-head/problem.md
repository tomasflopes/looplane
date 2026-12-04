# Head to Head

In a round-robin tournament every team plays every other team **once**. All the scores are in one grid: the cell in row `i` and column `j` is how many goals team `i` scored **against team `j`** in their match. So the match between teams `i` and `j` ended `grid[i][j]`–`grid[j][i]`. The diagonal means nothing, because a team never plays itself.

A win is worth 3 points, a draw 1 and a loss 0. Find the **champion** using these rules, in order:

1. More **points**.
2. Better **goal difference**: goals scored minus goals conceded.
3. More **goals scored**.
4. The **lower team number**.

Teams are numbered from 1. Submit three numbers: the champion, its points, and how many of its matches were **draws**.

Your input starts with the number of teams, then the grid, one row per line.

Example input:

```text
4
0 1 0 1
1 0 0 2
0 1 0 1
1 3 1 0
```

The matches are 1–1, 0–0 and 1–1 for team 1 against teams 2, 3 and 4. Team 3 beats team 2 1–0, team 4 beats team 2 3–2, and teams 3 and 4 draw 1–1. Teams 3 and 4 both have 5 points and a goal difference of +1. Team 4 scored 5 goals and team 3 only 2, so team 4 wins with 2 draws. The answer is `4 5 2`.
