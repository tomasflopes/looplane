# Endurance Race

A team is simulating an [endurance race](https://en.wikipedia.org/wiki/Endurance_racing_%28motorsport%29) that lasts `D` milliseconds, to see how far their car will get.

The car's lap times follow a fixed plan:

- The first lap starts from a [standstill](https://en.wikipedia.org/wiki/Standing_start) and takes `F` milliseconds.
- After that, the car drives the laps of the plan in order. When it reaches the end of the plan, it starts again from the first lap of the plan and keeps going round like that until the race is over.

A lap is **completed** if it ends at or before the moment `D`. When the clock hits `D`, the car is usually somewhere in the middle of a lap. Work out:

1. How many laps the car completed.
2. How many milliseconds the car had already driven of the lap it was on when the race ended. If the race ends at exactly the moment a lap ends, this is 0.

`D` is between 10¹⁷ and 10¹⁸ milliseconds, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)).

## Input

The first line has `F` and `D`. The second line says how many laps the plan has and the third line has the plan's lap times.

## Output

Two numbers separated by a space: the laps completed, then the milliseconds into the unfinished lap.

## Example 1

```text
100 1000
3
90 80 95
```

The first lap ends at 100. From then on the laps take 90, 80, 95, 90, 80, 95, … so the car crosses the line at:

```text
100 | 190 270 365 | 455 535 630 | 720 800 895 | 985 1065
```

The lap that would end at 1065 is too late, because the race stops at 1000. So 11 laps were completed, the last one at 985 and the car had driven 1000 − 985 = 15 ms of its 12th lap. The answer is `11 15`.

## Example 2

```text
50 500
2
100 150
```

The car crosses the line at 50, 150, 300 and 400. The next lap would end at 550. That's 4 laps and 500 − 400 = 100 ms into the 5th. The answer is `4 100`.

## Example 3

```text
300 250
1
100
```

The race is over before the first lap ends. No laps were completed and the car has driven all 250 ms of its first lap. The answer is `0 250`.
