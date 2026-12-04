# The Scoring Run

Commentators love a **scoring run**: points scored by one team in a row, while the other team scores nothing. In a game log, a run is a block of **consecutive** events by the same team. It ends as soon as the other team scores.

Find the **largest number of points** in any single run.

The log comes from a 24-hour charity marathon game. Every line is one scoring event: the team (`H` for home or `A` for away) and the points scored (1, 2 or 3). The first line of your input is how many events follow.

Example input:

```text
5
H 2
H 3
A 2
A 3
A 3
```

The home team has a run of 2 + 3 = 5 points, then the away team has a run of 2 + 3 + 3 = 8 points. The answer is `8`.
