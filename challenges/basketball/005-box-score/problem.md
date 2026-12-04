# Box Score

A season grid has one row per player and one column per game. Each cell is the points the player scored in that game, or **`-1`** if the player **did not play** (injured or rested).

Find three things:

1. **The best scorer.** The player with the highest **average** points per game played. Only players who played **at least `M` games** qualify. On a tie, pick the lower player number.
2. **The team's best game.** The game where the team scored the most points in total. Skip the `-1` cells. On a tie, pick the earliest game.
3. **The longest hot streak.** The most games **in a row** where one player scored **20 or more**. Games the player did not play are **skipped**: they neither break the streak nor add to it. A game they played with fewer than 20 points breaks it.

Players and games are numbered from 1. Submit the three answers on one line.

Your input starts with `M`. Then comes a line with the number of players and the number of games, then one row per player.

Example input:

```text
3
3 4
20 -1 22 25
-1 40 -1 -1
10 12 30 21
```

- Player 1 averages 67 ÷ 3 ≈ 22.3 over 3 games. Player 2 averages 40 but played only 1 game, so they do not qualify. Player 3 averages 73 ÷ 4 = 18.25. The best scorer is player 1.
- The games total 30, 52, 52 and 46 points. Games 2 and 3 tie, so the best game is game 2.
- Player 1 scored 20, missed a game, then scored 22 and 25. The missed game is skipped, so that is a streak of 3.

The answer is `1 2 3`.
