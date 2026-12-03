# The Biggest Lead

A charity marathon game lasted 24 hours, and the scorer logged every basket. Every line of the log is one scoring event: the team (`H` for home or `A` for away) and the points scored (1, 2 or 3). Both teams start at 0.

What was the **biggest lead** that **either** team had at any moment? The lead is the difference between the two scores.

The first line of your input is how many events follow. Each line after that is one event.

Example input:

```text
5
H 2
H 3
A 2
A 3
A 3
```

The scores after each event are 2–0, 5–0, 5–2, 5–5 and 5–8. The biggest gap is 5, when the home team led 5–0. The away team's best lead was 3. The answer is `5`.
