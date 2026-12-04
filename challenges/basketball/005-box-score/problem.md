# Box Score

A season's scoring is stored as a grid. Each **row** is a player and each **column** is a game, so the value in row `p`, column `g` is how many points player `p` scored in game `g`.

The club needs two numbers for its end-of-season report:

1. The **top scorer**: the player with the most points over the whole season.
2. The **best team game**: the game in which the whole team scored the most points.

Players and games are numbered from **1**. If there is a tie, choose the lower number. Submit both numbers on one line, the player first, separated by one space.

The first line of your input is the number of players (rows) and games (columns). Each line after that is one player's points, game by game.

Example input:

```text
3 4
10 20 5 8
12 3 30 9
7 9 1 22
```

The players' totals are 43, 54 and 39, so player 2 is the top scorer. The games' totals are 29, 32, 36 and 39, so game 4 was the best. The answer is `2 4`.
