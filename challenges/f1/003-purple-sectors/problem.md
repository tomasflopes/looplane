# Purple Sectors

A lap is split into **three sectors**, and the timing screen records the time of each one in milliseconds. During a long session the engineers track two things:

1. **Personal best laps.** A lap whose total time (the three sectors added up) is **strictly faster** than every earlier lap.
2. **Purple sectors.** A sector time that is **strictly faster** than every earlier time **in that same sector**. Sector 1 is only compared with other sector 1 times, and so on.

The first lap is always a personal best, and all three of its sectors are purple.

Count both. Submit the number of personal best laps and the number of purple sectors on one line, separated by one space.

The first line of your input is how many laps follow. Each line after that is one lap: its sector 1, 2 and 3 times.

Example input:

```text
4
30000 35000 25000
29900 35100 25000
30100 34800 25100
29950 34900 24800
```

- Lap 1 is a personal best (90000) with 3 purple sectors.
- Lap 2 also totals 90000. Only equalling the best does not count. Its sector 1 (29900) is purple.
- Lap 3 totals 90000 again. Its sector 2 (34800) is purple.
- Lap 4 totals 89650, a personal best. Only its sector 3 (24800) is purple, because 29950 and 34900 are slower than the best sector 1 and sector 2 times so far.

That is 2 personal best laps and 6 purple sectors. The answer is `2 6`.
