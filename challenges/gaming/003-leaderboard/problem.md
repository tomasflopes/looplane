# Leaderboard

An online game keeps a log of every round that was played. Each line of the log names a player and the points they earned in that round. The same player appears many times, and their total is the sum of all their rounds.

Who is at the top of the [leaderboard](https://en.wikipedia.org/wiki/Score_%28video_games%29)? The champion is the player with the highest total. Names always start with a capital letter and have no spaces.

## Input

Each line is one round: a player's name and the points they earned.

## Output

The champion's total points, multiplied by how many different players appear in the log.

## Example 1

```text
Ana 50
Bruno 70
Ana 30
Cleo 80
Bruno 20
```

| Player | Rounds | Total |
| ------ | ------ | ----- |
| Ana    | 50, 30 | 80    |
| Bruno  | 70, 20 | 90    |
| Cleo   | 80     | 80    |

Bruno has the most points. There are 3 players. The answer is 90 × 3 = `270`.

## Example 2

```text
Zed 10
Amy 10
```

Both players have 10 points, so the highest total is 10. The answer is 10 × 2 = `20`.

## Example 3

```text
Rui 5
Rui 5
Sara 6
Sara 3
```

Rui has 10 points and Sara has 9. The answer is 10 × 2 = `20`.
