# League Table

You have every result of a league season and you need to build the [league table](https://en.wikipedia.org/wiki/Standings_%28sports%29) to find out where every team finished.

A win is worth [3 points](https://en.wikipedia.org/wiki/Three_points_for_a_win), a draw 1 point and a loss 0. Teams are ranked using these rules, one after another. Each rule only matters if the teams are tied on all the rules before it:

1. More points.
2. Better [goal difference](https://en.wikipedia.org/wiki/Goal_difference): goals scored minus goals conceded.
3. More goals scored.
4. The team whose name comes first in alphabetical order.

## Input

The first line has the names of the teams, in no particular order. Each line after that is one match, written as `Home 2-1 Away`, with the home team's goals first.

## Output

Number the teams 1, 2, 3 and so on, in the order of the first line. Multiply each team's number by its final position in the table (1 for the champion) and add up the results.

## Example 1

```text
Douro Braga Avila Cadiz
Braga 2-1 Avila
Avila 2-1 Cadiz
Douro 2-3 Avila
Braga 0-1 Cadiz
Douro 1-0 Braga
Cadiz 0-1 Douro
```

The final table:

| Team  | Points | Scored | Conceded | Difference |
| ----- | ------ | ------ | -------- | ---------- |
| Avila | 6      | 6      | 5        | +1         |
| Douro | 6      | 4      | 3        | +1         |
| Braga | 3      | 2      | 3        | −1         |
| Cadiz | 3      | 2      | 3        | −1         |

Avila and Douro have the same points and goal difference, but Avila scored more goals, so Avila are champions. Braga and Cadiz are tied on everything, so the name decides: Braga comes first and Cadiz finish last.

In the first line, Avila is number 3, Douro 1, Braga 2 and Cadiz 4. The answer is 3 × 1 + 1 × 2 + 2 × 3 + 4 × 4 = `27`.

## Example 2

```text
Gaia Faro Elvas
Faro 1-1 Gaia
Elvas 0-2 Faro
Gaia 3-1 Elvas
Gaia 0-0 Faro
```

| Team  | Points | Scored | Conceded | Difference |
| ----- | ------ | ------ | -------- | ---------- |
| Gaia  | 5      | 4      | 2        | +2         |
| Faro  | 5      | 3      | 1        | +2         |
| Elvas | 0      | 1      | 5        | −4         |

Gaia and Faro tie on points and goal difference and Gaia scored one more goal. The final order is Gaia (number 1), Faro (2) and Elvas (3). The answer is 1 × 1 + 2 × 2 + 3 × 3 = `14`.
