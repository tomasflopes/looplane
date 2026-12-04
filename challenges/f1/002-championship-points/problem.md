# Championship Points

A driver's whole career is in front of you, one result per race. Work out how many championship points they scored in total.

Points are awarded for the finishing position. Any position below 10th scores nothing.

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

Each result is written in one of three ways:

- A position, like `4`.
- A position followed by `F`, like `4F`, when the driver also set the **fastest lap** of the race. That earns **1 bonus point**, but **only if** the driver finished in the top 10.
- `DNF` ("did not finish"), when the driver retired. That scores nothing.

The first line of your input is how many races follow. The second line has the results, separated by spaces.

Example input:

```text
6
1F 3 DNF 12F 10F 2
```

That is 25 + 1, then 15, then 0 for the retirement, then 0 for 12th (no bonus outside the top 10), then 1 + 1, then 18. The answer is `61`.
