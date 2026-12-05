# Monitor Beeps

Each patient in a ward wears **two** monitors. The first beeps every `A` milliseconds and the second every `B` milliseconds. Both are switched on together at millisecond 0, so their first beeps are at `A` and `B`. The switch-on itself is not a beep.

When both monitors of a patient beep in the **same millisecond**, the nurses' screen flashes. Over a shift that lasts `T` milliseconds, find:

1. How many flashes there are in total, over all patients. A beep exactly at `T` still counts.
2. Which patient causes the **most** flashes. On a tie, pick the lower patient number.

`T` is between 10¹⁷ and 10¹⁸.

Your input starts with `T`, then the number of patients, then one line per patient with `A` and `B`. Patients are numbered from 1. Submit the two numbers.

Example input:

```text
100
3
4 6
5 10
7 9
```

- Patient 1's monitors beep together at 12, 24, …, 96: 8 times.
- Patient 2's beep together every 10 ms: 10 times.
- Patient 3's beep together only at 63: once.

The answer is `19 2`.
