# Goal Difference

You have every result of your club's season. Scores are always written the way the stadium scoreboard shows them: **home team's goals first**, then the away team's.

Each result starts with a letter that says where **your** club played:

- `H2-1`: your club played **at home** and won 2–1. You scored 2 and conceded 1.
- `A0-3`: your club played **away**. The home team scored 0 and **you scored 3**, so you won.

Submit two numbers:

1. Your club's **goal difference**: all goals scored minus all goals conceded. It can be negative.
2. How many goals your club scored **in away games**.

Your input starts with the number of matches, then the results separated by spaces.

Example input:

```text
5
H2-1 A0-3 H1-1 A2-0 H0-2
```

Your club scored 2, 3, 1, 0 and 0 goals, which is 6, and conceded 1, 0, 1, 2 and 2, which is also 6. Away, it scored 3 and 0. The answer is `0 3`.
