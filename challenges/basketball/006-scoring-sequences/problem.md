# Scoring Sequences

In basketball a [basket](https://en.wikipedia.org/wiki/Field_goal_%28basketball%29) can be worth 1, 2 or 3 points. A final score could have been reached through many different **sequences** of baskets. For example, a score of 3 could have come from:

```text
1 + 1 + 1
1 + 2
2 + 1
3
```

That's 4 sequences. The order matters, so `1 + 2` and `2 + 1` are different. A score of 0 has exactly one sequence: no baskets at all.

You have the final scores of every team in a league. For each score, count the sequences that reach it, then add up all those counts.

The numbers get very large, so give the answer **[modulo](https://en.wikipedia.org/wiki/Modulo) 1,000,000,007**, which means the remainder after dividing by 1,000,000,007. You can take the remainder after each addition along the way; the final remainder comes out the same.

## Input

The first line says how many scores there are. The second line has the scores, separated by spaces. No score is above 150.

## Output

The total number of sequences over all the scores, modulo 1,000,000,007.

## Example 1

```text
3
3 4 5
```

A score of 3 has the 4 sequences listed above. A score of 4 has 7:

```text
1+1+1+1   1+1+2   1+2+1   2+1+1   2+2   1+3   3+1
```

A score of 5 has 13. 4 + 7 + 13 = 24. The answer is `24`.

## Example 2

```text
3
1 2 6
```

A score of 1 has 1 sequence, 2 has 2 (`1+1` and `2`) and 6 has 24. The answer is `27`.
