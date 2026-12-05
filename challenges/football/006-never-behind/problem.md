# Never Behind

A final score like 2–1 hides the story of the match: the goals could have come in different **orders**. For 2–1, the order could be home, home, away; or home, away, home; or away, home, home.

A home team's fans want matches where their team was **never behind**: at no moment did the away team have more goals. A tied score is fine. Of the three orders for 2–1, only the last one has the home team behind, after the first goal, so 2 orders count.

You have the final scores of many matches, written as `home-away`, with at most 30 goals per team. For each match, count the orders in which the home team was never behind. If the away team won, that is 0.

Submit the number of the match with the **most** such orders and that count. On a tie, pick the earliest match. Matches are numbered from 1.

The counts can be larger than an `int` holds.

Your input starts with the number of matches, then the scores separated by spaces.

Example input:

```text
4
2-1 1-2 3-1 2-2
```

- 2–1: 2 orders.
- 1–2: 0, since the away team won.
- 3–1: 3 orders. Only away, home, home, home has the home team behind.
- 2–2: 2 orders: home, home, away, away and home, away, home, away.

The answer is `3 3`.
