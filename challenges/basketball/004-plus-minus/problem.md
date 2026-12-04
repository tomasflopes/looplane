# Plus-Minus

**Plus-minus** measures how a team does while one player is on the court. Every time the home team scores, each home player **on the court** gets that many points added. Every time the away team scores, each home player on the court gets that many points taken away.

The home team has 12 players, numbered 1 to 12. Players **1 to 5 start** the game on the court, and the rest are on the bench. During the game, substitutions change who is on the court.

Your input starts with the five starters. Then comes the number of events, then one event per line:

- `H 3`: the home team scored 3 points.
- `A 2`: the away team scored 2 points.
- `SUB 7 2`: player 7 comes **in**, and player 2 goes **out**.

Submit four numbers: the player with the **highest** plus-minus and their plus-minus, then the player with the **lowest** plus-minus and theirs. Players who never played have a plus-minus of 0, and they count too. On a tie, pick the **lower** player number.

Example input:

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

- Players 1 to 5 get +2, then −3.
- Player 6 replaces player 1. Players 2 to 6 get +3, then −2.
- Player 1 replaces player 2. Players 1 and 3 to 6 get +2.

The totals are: player 1 is +1, player 2 is 0, players 3, 4 and 5 are +2, player 6 is +3 and players 7 to 12 are 0. The highest is player 6 with 3. The lowest is 0, and the lowest player number with 0 is player 2. The answer is `6 3 2 0`.
