# Endurance Race

A team simulates an endurance race that lasts `D` milliseconds. Their car's lap times follow a fixed plan:

- The **first lap** is a standing start and takes `F` milliseconds.
- After that, the car drives the `n` laps of the **plan** in order, then starts the plan again from its first lap, and so on until the race ends.

A lap is **completed** if it ends at or before `D`. Find two things:

1. How many laps the car completes.
2. How many milliseconds the car has driven of the lap it is on when the race ends. If the race ends exactly as a lap ends, that is 0.

`D` is between 10¹⁷ and 10¹⁸ milliseconds.

Your input starts with `F` and `D`. Then comes `n`, then the plan's lap times. Submit the two numbers.

Example input:

```text
100 1000
3
90 80 95
```

The first lap ends at 100. One pass of the plan takes 90 + 80 + 95 = 265, and 3 full passes fit in the 900 that are left, ending at 895. The next lap of 90 ends at 985, and the one after would end at 1065, too late. That is 1 + 9 + 1 = 11 laps, and the car has driven 1000 − 985 = 15 of the 12th. The answer is `11 15`.
