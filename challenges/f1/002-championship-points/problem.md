# Championship Points

You have a driver's whole career in front of you, one result per race and you want to know how many [championship points](https://en.wikipedia.org/wiki/List_of_Formula_One_points_systems) they scored.

Points depend on where the driver finished. Only the top 10 score:

| Position | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th | 10th |
| -------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---- |
| Points   | 25  | 18  | 15  | 12  | 10  | 8   | 6   | 4   | 2   | 1    |

Each result is written in one of three ways:

- A plain position, like `4`.
- A position followed by `F`, like `4F`. This means the driver also set the [fastest lap](https://en.wikipedia.org/wiki/Fastest_lap) of the race, which is worth 1 bonus point. The bonus only counts if the driver finished in the top 10, so `12F` is still worth nothing.
- `DNF`, short for "[did not finish](https://en.wikipedia.org/wiki/Did_not_finish)". The driver retired from the race and scores nothing.

## Input

The first line says how many races there are. The second line has the results, separated by spaces.

## Output

The driver's total number of points.

## Example 1

```text
6
1F 3 DNF 12F 10F 2
```

Race by race:

- `1F`: a win plus the fastest lap, 25 + 1 = 26.
- `3`: third place, 15.
- `DNF`: 0.
- `12F`: 12th scores nothing and the bonus doesn't count outside the top 10. 0.
- `10F`: 1 for 10th place, plus 1 for the fastest lap. 2.
- `2`: second place, 18.

26 + 15 + 0 + 0 + 2 + 18 = 61. The answer is `61`.

## Example 2

```text
5
DNF 11F 5F 10 1
```

The retirement and the 11th place score nothing, even with a fastest lap. Then 10 + 1 for `5F`, 1 for 10th and 25 for the win. The answer is `37`.
