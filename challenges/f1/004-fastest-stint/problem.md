# The Fastest Stint

The strategists want to know the driver's best stint: the **smallest total time** over any `K` **consecutive** laps.

Your input has three lines:

1. `K`, the length of the stint.
2. How many lap times follow.
3. The lap times in milliseconds, in the order they were driven.

Submit the smallest total time of any `K` consecutive laps.

Example input:

```text
3
6
90000 85000 86000 84000 92000 83000
```

The stints of 3 laps add up to 261000, 255000, 262000 and 259000. The answer is `255000`.
