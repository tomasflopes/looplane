# League Table

You have the results of every match in a league season, one per line, in the form `Home 2-1 Away`: the home team, the score (home goals first) and the away team.

Build the league table and find the **champion**. For every match, each team gets **3 points** for a win, **1** for a draw and **0** for a loss. Rank the teams by:

1. **Most points.**
2. If points are level, the better **goal difference** (goals scored minus goals conceded, over all their matches).
3. If that is level too, the name that comes **first alphabetically**.

The first line of your input is how many matches follow. Submit the champion's name exactly as it is written.

Example input:

```text
4
Porto 2-1 Braga
Lisboa 1-1 Porto
Braga 3-0 Lisboa
Lisboa 2-0 Braga
```

Porto has 3 + 1 = 4 points and a goal difference of +1. Lisboa also has 4 points, but a goal difference of −1. Braga has 3 points. The answer is `Porto`.
