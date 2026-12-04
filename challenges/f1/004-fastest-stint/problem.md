# The Fastest Stint

The strategists want the driver's best stint: the **smallest total time** over any `K` **consecutive** laps.

There is a catch. The lap list includes **pit stops**, written as `P`. A pit stop is not a lap, and it **breaks** the stint: a group of `K` laps only counts if no pit stop falls inside it. The laps either side of a pit stop are never in the same group.

Your input has three lines:

1. `K`, the length of the stint.
2. How many entries follow.
3. The entries, separated by spaces: lap times in milliseconds, with a `P` for every pit stop.

Submit the smallest total time of any `K` consecutive laps with no pit stop between them.

Example input:

```text
2
8
90000 85000 P 84000 86000 83000 P 99000
```

The valid groups of 2 laps are `90000 85000` (175000), `84000 86000` (170000) and `86000 83000` (169000). `85000` and `84000` are not consecutive, because the pit stop is between them. `99000` is alone in its stint. The answer is `169000`.
