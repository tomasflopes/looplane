# Monitor Beeps

Each patient on a ward wears **two** [monitors](https://en.wikipedia.org/wiki/Monitoring_%28medicine%29). The first one beeps every `A` milliseconds and the second one every `B` milliseconds. Both are switched on together at millisecond 0. The switch-on is not a beep, so their first beeps come at `A` and at `B`.

Whenever both of a patient's monitors beep in the same millisecond, the nurses' screen flashes. For example, if `A` is 4 and `B` is 6, the first monitor beeps at 4, 8, 12, 16, 20, 24, … and the second at 6, 12, 18, 24, … so they beep together at 12, 24, 36 and so on.

A shift lasts `T` milliseconds. A beep at exactly `T` still counts. Work out:

1. How many flashes there are during the shift, over all patients together.
2. Which patient causes the most flashes. If several patients tie, pick the lowest patient number.

`T` is between 10¹⁷ and 10¹⁸, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)).

## Input

The first line is `T`. The second line says how many patients there are. Each line after that is one patient: `A` and `B`. Patients are numbered from 1.

## Output

Two numbers separated by a space: the total number of flashes, then the patient with the most flashes.

## Example 1

```text
100
3
4 6
5 10
7 9
```

- Patient 1's monitors beep together at 12, 24, 36, 48, 60, 72, 84 and 96. That's 8 flashes.
- Patient 2's second monitor beeps at 10, 20, …, 100 and the first one beeps at all of those moments too. That's 10 flashes.
- Patient 3's monitors only line up at 63. That's 1 flash.

The total is 19 and patient 2 caused the most. The answer is `19 2`.

## Example 2

```text
60
3
6 4
20 30
5 7
```

Patient 1's monitors line up every 12 ms, 5 times in 60 ms. Patient 2's line up first at 60, which still counts. Patient 3's would first line up at 35, then at 70, which is too late. That's 5 + 1 + 1. The answer is `7 1`.
