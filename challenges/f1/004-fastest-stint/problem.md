# The Fastest Stint

A [**stint**](https://en.wikipedia.org/wiki/Glossary_of_motorsport_terms#S) is a run of laps driven one after another without stopping. The strategists want to know the driver's best stint of a given length: out of all groups of `K` consecutive laps, which one has the smallest total time?

The lap list also contains [**pit stops**](https://en.wikipedia.org/wiki/Pit_stop), written as `P`. A pit stop is not a lap, so it is never part of a total. It also breaks the stint: a group of `K` laps only counts if there is no pit stop anywhere inside it. The lap just before a pit stop and the lap just after it can never be in the same group.

## Input

1. The first line is `K`, the number of laps in a stint.
2. The second line says how many entries follow.
3. The third line has the entries, separated by spaces: lap times in milliseconds, with a `P` wherever the car stopped in the pits.

## Output

The smallest total time of any `K` consecutive laps that have no pit stop between them.

## Example 1

```text
2
8
90000 85000 P 84000 86000 83000 P 99000
```

The pit stops split the laps into three stints: `90000 85000`, then `84000 86000 83000`, then `99000` on its own.

The groups of 2 consecutive laps are:

- `90000 85000`: 175000
- `84000 86000`: 170000
- `86000 83000`: 169000

`85000` and `84000` look like neighbours, but there is a pit stop between them, so they can't be grouped. `99000` has no partner. The answer is `169000`.

## Example 2

```text
3
9
88000 P 86000 87000 P 85000 86000 84000 90000
```

Only the last stint is long enough to hold 3 laps. Its two groups of 3 are `85000 86000 84000` (255000) and `86000 84000 90000` (260000). The answer is `255000`.
