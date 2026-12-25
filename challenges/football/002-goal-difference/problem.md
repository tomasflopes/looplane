# Goal Difference

You have every result of your club's season. Scores are always written the way the stadium scoreboard shows them: the [**home**](https://en.wikipedia.org/wiki/Glossary_of_association_football_terms#H) team's goals first, then the **away** team's goals. That means the first number is only your club's score when your club played at home.

Each result starts with a letter saying where your club played:

- `H2-1`: your club played at home, so it scored 2 and conceded 1. A win.
- `A0-3`: your club played away. The home team scored 0 and your club scored 3. Also a win.
- `A2-0`: away again. The home team scored 2 and your club scored 0. A loss, even though it looks like a 2-0 win at first glance.

Work out:

1. Your club's [**goal difference**](https://en.wikipedia.org/wiki/Goal_difference): all the goals it scored minus all the goals it conceded. It can be negative.
2. How many goals your club scored in its away games.

## Input

The first line says how many matches there are. The second line has the results, separated by spaces.

## Output

Two numbers separated by a space: the goal difference, then the away goals.

## Example 1

```text
5
H2-1 A0-3 H1-1 A2-0 H0-2
```

| Result | Where | Scored | Conceded |
| ------ | ----- | ------ | -------- |
| H2-1   | home  | 2      | 1        |
| A0-3   | away  | 3      | 0        |
| H1-1   | home  | 1      | 1        |
| A2-0   | away  | 0      | 2        |
| H0-2   | home  | 0      | 2        |

Your club scored 6 and conceded 6, so the goal difference is 0. Away from home it scored 3 + 0 = 3. The answer is `0 3`.

## Example 2

```text
4
A3-1 A1-1 H0-0 H4-0
```

The first game was a 1-3 defeat away, then a 1-1 draw away, a 0-0 draw at home and a 4-0 win at home. Your club scored 6 and conceded 4 and 2 of its goals came away. The answer is `2 2`.
