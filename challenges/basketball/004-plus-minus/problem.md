# Plus-Minus

[**Plus-minus**](https://en.wikipedia.org/wiki/Plus%E2%80%93minus_%28sports%29) measures how a team does while a particular player is on the court. Whenever the home team scores, every home player on the court at that moment gets those points added to their plus-minus. Whenever the away team scores, every home player on the court gets those points taken away. Players on the bench aren't affected.

The home team has 12 players, numbered 1 to 12. Players 1 to 5 start the game on the court and the rest start on the bench. During the game, [**substitutions**](https://en.wikipedia.org/wiki/Substitution_%28sport%29) swap a player on the bench with a player on the court.

## Input

The first line lists the five starters. The second line says how many events there are. Each line after that is one event:

- `H 3`: the home team scored 3 points.
- `A 2`: the away team scored 2 points.
- `SUB 7 2`: player 7 comes **on** and player 2 goes **off**.

## Output

Four numbers separated by spaces: the player with the highest plus-minus and their plus-minus, then the player with the lowest plus-minus and theirs. Players who never got on the court have a plus-minus of 0 and are included. On a tie, pick the lower player number.

## Example 1

```text
1 2 3 4 5
7
H 2
A 3
SUB 6 1
H 3
A 2
SUB 1 2
H 2
```

| Event     | On the court | Change           |
| --------- | ------------ | ---------------- |
| `H 2`     | 1 2 3 4 5    | +2 for 1 to 5    |
| `A 3`     | 1 2 3 4 5    | −3 for 1 to 5    |
| `SUB 6 1` | 6 2 3 4 5    |                  |
| `H 3`     | 2 3 4 5 6    | +3 for 2 to 6    |
| `A 2`     | 2 3 4 5 6    | −2 for 2 to 6    |
| `SUB 1 2` | 1 3 4 5 6    |                  |
| `H 2`     | 1 3 4 5 6    | +2 for 1, 3 to 6 |

The totals are: player 1 is +1, player 2 is 0, players 3, 4 and 5 are +2, player 6 is +3 and players 7 to 12 never played, so they are 0. The highest is player 6 with 3. The lowest is 0, shared by player 2 and players 7 to 12 and player 2 has the lowest number. The answer is `6 3 2 0`.

## Example 2

```text
1 2 3 4 5
6
SUB 12 5
A 3
SUB 5 1
H 2
SUB 1 12
A 1
```

- Player 12 replaces player 5. Players 1, 2, 3, 4 and 12 lose 3.
- Player 5 comes back for player 1. Players 2, 3, 4, 5 and 12 gain 2.
- Player 1 comes back for player 12. Players 1, 2, 3, 4 and 5 lose 1.

Player 1 ends on −4, players 2 to 4 on −2, player 5 on +1 and player 12 on −1. The answer is `5 1 1 -4`.
