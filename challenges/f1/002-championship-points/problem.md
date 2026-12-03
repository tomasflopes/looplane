# Championship Points

A driver's whole career is in front of you: the finishing position in every race they started. Work out how many championship points they scored in total.

Points are awarded like this. Any position below 10th scores nothing.

| Position | Points |
| -------- | ------ |
| 1st      | 25     |
| 2nd      | 18     |
| 3rd      | 15     |
| 4th      | 12     |
| 5th      | 10     |
| 6th      | 8      |
| 7th      | 6      |
| 8th      | 4      |
| 9th      | 2      |
| 10th     | 1      |

The first line of your input is how many races follow. The second line has the finishing positions, separated by spaces. Submit one integer: the total points.

Example input:

```text
5
1 3 11 2 10
```

That is 25 + 15 + 0 + 18 + 1, so the answer is `59`.
