# Race Leader

The lap chart of a race is a grid. Each row is a driver and each column is a lap, so the number in row `d`, column `l` is how long driver `d` took to drive lap `l`, in milliseconds.

Who is leading the race? Not the driver with the fastest last lap, but the one who has spent the least time on track **so far**. After lap 3, for example, that means adding up each driver's times for laps 1, 2 and 3 and taking the smallest total. These running totals are called [**cumulative times**](https://en.wikipedia.org/wiki/Running_total). If two drivers have exactly the same total, the one with the lower number is ahead.

Work out two things:

1. How many times the lead changed hands. Compare the leader after each lap with the leader after the lap before. The leader after lap 1 is where the race starts, so it doesn't count as a change.
2. Which driver was the leader after the most laps. If several drivers led for the same number of laps, pick the lowest driver number.

Drivers are numbered from 1, starting with the top row.

## Input

The first line has the number of drivers (rows) and the number of laps (columns). Each line after that is one driver's lap times.

## Output

Two numbers separated by a space: the number of lead changes, then the driver who led after the most laps.

## Example 1

```text
3 4
85000 84000 86000 85500
84500 84200 85000 85600
86000 82000 84800 85400
```

Here are the running totals after each lap:

| Driver | After lap 1 | After lap 2 | After lap 3 | After lap 4 |
| ------ | ----------- | ----------- | ----------- | ----------- |
| 1      | 85000       | 169000      | 255000      | 340500      |
| 2      | 84500       | 168700      | 253700      | 339300      |
| 3      | 86000       | 168000      | 252800      | 338200      |

Driver 2 leads after lap 1. Driver 3 takes over after lap 2 and stays ahead. That's 1 lead change and driver 3 led after 3 of the 4 laps. The answer is `1 3`.

## Example 2

```text
3 3
80000 80000 80000
81000 79000 80500
79500 81000 80000
```

| Driver | After lap 1 | After lap 2 | After lap 3 |
| ------ | ----------- | ----------- | ----------- |
| 1      | 80000       | 160000      | 240000      |
| 2      | 81000       | 160000      | 240500      |
| 3      | 79500       | 160500      | 240500      |

Driver 3 leads after lap 1. After lap 2, drivers 1 and 2 are tied on 160000, so driver 1, the lower number, leads. Driver 1 is still ahead after lap 3. That's 1 change and driver 1 led after 2 laps. The answer is `1 1`.
