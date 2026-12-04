# League Table

You have every result of a league season. Build the table and find the **champion** and the team that finished **last**.

A win is worth 3 points, a draw 1 and a loss 0. Teams are ranked by these rules, in order. Each rule only matters when the ones before it are tied:

1. More **points**.
2. Better **goal difference**: goals scored minus goals conceded.
3. More **goals scored**.
4. **Alphabetical order** of the name: the name that comes first ranks higher.

Your input starts with the number of teams and their names on one line, in no particular order. Then comes the number of matches, then one match per line as `Home 2-1 Away`, with the home team's goals first. Submit the champion's name and the last team's name.

Example input:

```text
4
Douro Braga Avila Cadiz
6
Braga 2-1 Avila
Avila 2-1 Cadiz
Douro 2-3 Avila
Braga 0-1 Cadiz
Douro 1-0 Braga
Cadiz 0-1 Douro
```

| Team  | Points | Scored | Conceded | Difference |
| ----- | ------ | ------ | -------- | ---------- |
| Avila | 6      | 6      | 5        | +1         |
| Douro | 6      | 4      | 3        | +1         |
| Braga | 3      | 2      | 3        | −1         |
| Cadiz | 3      | 2      | 3        | −1         |

Avila and Douro tie on points and goal difference, and Avila scored more. Braga and Cadiz tie on everything, so Braga ranks higher by name and Cadiz is last. The answer is `Avila Cadiz`.
