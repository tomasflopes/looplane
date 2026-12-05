# Scoring Sequences

In basketball a basket is worth **1**, **2** or **3** points. A team's final score could have been reached in many different **orders** of baskets. For example, a score of 3 can be reached in 4 ways: `1+1+1`, `1+2`, `2+1` or `3`. Order matters, so `1+2` and `2+1` are different.

You have the final scores of a whole league. For each score, count the number of orders that reach it. Submit the **sum** of these counts over all scores, **modulo 1,000,000,007**: the remainder after dividing by that number.

Scores go up to 150.

Your input starts with the number of scores, then the scores separated by spaces.

Example input:

```text
3
3 4 5
```

A score of 3 can be reached in 4 ways, 4 in 7 ways and 5 in 13 ways. The answer is `24`.
