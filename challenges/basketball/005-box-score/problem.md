# Box Score

A season grid has one row per player and one column per game. Each cell holds the points that player scored in that game, or `-1` if the player **did not play** that game (injured or rested). Players and games are numbered from 1.

Find three things:

1. **The best scorer.** The player with the highest average [points per game](https://en.wikipedia.org/wiki/Points_per_game), counting only the games they played. A player who scored 40 in a single game shouldn't beat someone who averaged 30 over the whole season, so only players who played at least `M` games qualify. On a tie, pick the lower player number.
2. **The team's best game.** The game where the whole team scored the most points together. Skip the `-1` cells. On a tie, pick the earliest game.
3. **The longest [hot streak](https://en.wikipedia.org/wiki/Hot_hand).** The most games in a row in which one player scored 20 or more. Games the player missed are skipped: they don't break the streak, but they don't add to it either. A game they played with fewer than 20 points does break it.

## Input

The first line is `M`. The second line has the number of players and the number of games. Each line after that is one player's row.

## Output

Three numbers separated by spaces: the best scorer, the best game and the longest hot streak.

## Example 1

```text
3
3 4
20 -1 22 25
-1 40 -1 -1
10 12 30 21
```

Best scorer:

| Player | Games played | Points | Average | Qualifies? |
| ------ | ------------ | ------ | ------- | ---------- |
| 1      | 3            | 67     | 22.33   | yes        |
| 2      | 1            | 40     | 40      | no         |
| 3      | 4            | 73     | 18.25   | yes        |

Best game: the games total 30, 52, 52 and 46. Games 2 and 3 tie, so it's game 2.

Hot streak: player 1 scored 20, missed a game, then scored 22 and 25. The missed game is skipped, so that's 3 in a row. Player 3 only has 30 and 21 together, a streak of 2.

The answer is `1 2 3`.

## Example 2

```text
2
3 4
30 -1 30 10
25 25 -1 -1
-1 -1 -1 50
```

Player 1 averages 70 ÷ 3 ≈ 23.3 and player 2 averages 25. Player 3 played only one game, so they don't qualify, even though 50 is the highest. The games total 55, 25, 30 and 60, so the best is game 4. Player 1's streak of two 30s ends with the 10 and player 2 also has 2 in a row. The answer is `2 4 2`.
