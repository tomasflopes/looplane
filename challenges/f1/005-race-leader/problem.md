# Race Leader

The timing sheet is a grid. Each **row** is a driver and each **column** is a lap, so the value in row `d`, column `l` is driver `d`'s time on lap `l`, in milliseconds.

The **race leader** after a lap is not the driver with the fastest lap: it is the driver with the smallest **total time so far**, from lap 1 up to and including that lap. If two drivers have the same total, the lower driver number leads.

Work out two things:

1. How many times the **lead changed**: how many laps ended with a different leader from the lap before. The leader after lap 1 is where the race starts, so it is not a change.
2. The driver who led **after the most laps**. If there is a tie, the lower driver number.

Drivers are numbered from **1**, starting at the top row. Submit both numbers on one line, separated by one space: the number of lead changes first.

The first line of your input is the number of drivers (rows) and laps (columns). Each line after that is one driver's lap times.

Example input:

```text
3 4
85000 84000 86000 85500
84500 84200 85000 85600
86000 82000 84800 85400
```

The running totals after each lap are:

| Driver | Lap 1 | Lap 2  | Lap 3  | Lap 4  |
| ------ | ----- | ------ | ------ | ------ |
| 1      | 85000 | 169000 | 255000 | 340500 |
| 2      | 84500 | 168700 | 253700 | 339300 |
| 3      | 86000 | 168000 | 252800 | 338200 |

Driver 2 leads after lap 1, then driver 3 leads after laps 2, 3 and 4. That is 1 lead change, and driver 3 led the most laps. The answer is `1 3`.
