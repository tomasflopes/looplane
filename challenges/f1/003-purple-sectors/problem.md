# Purple Sectors

A racing lap is split into three parts called [**sectors**](https://en.wikipedia.org/wiki/Glossary_of_motorsport_terms#S) and the timing screen shows the time for each one. Engineers love this, because it tells them where on the track a driver is quick and where they are losing time.

During a long session they keep an eye on two kinds of records.

[**Personal best laps.**](https://en.wikipedia.org/wiki/Personal_record) Add up a lap's three sector times to get its lap time. A lap is a personal best if its lap time is faster than every lap before it. Matching the best time isn't enough: it has to be strictly faster.

[**Purple sectors.**](https://en.wikipedia.org/wiki/Glossary_of_motorsport_terms#P) The timing screen paints a sector time purple when it is the fastest time so far in that sector. Each sector is only compared with the same sector on earlier laps, so a sector 2 time is compared with the earlier sector 2 times and so on. Again, it has to be strictly faster.

The first lap has nothing to compare with, so it is always a personal best and all three of its sectors are purple.

## Input

The first line says how many laps there are. Each line after that is one lap, with its sector 1, sector 2 and sector 3 times in milliseconds.

## Output

Two numbers separated by a space: how many laps were personal bests and how many sector times were purple.

## Example 1

```text
4
30000 35000 25000
29900 35100 25000
30100 34800 25100
29950 34900 24800
```

| Lap | Sector 1 | Sector 2 | Sector 3 | Lap time | Personal best? | Purple sectors |
| --- | -------- | -------- | -------- | -------- | -------------- | -------------- |
| 1   | 30000    | 35000    | 25000    | 90000    | yes            | all 3          |
| 2   | 29900    | 35100    | 25000    | 90000    | no, only equal | sector 1       |
| 3   | 30100    | 34800    | 25100    | 90000    | no             | sector 2       |
| 4   | 29950    | 34900    | 24800    | 89650    | yes            | sector 3       |

On lap 4, sector 1 (29950) is slower than lap 2's 29900 and sector 2 (34900) is slower than lap 3's 34800, so only sector 3 is purple.

That's 2 personal bests and 3 + 1 + 1 + 1 = 6 purple sectors. The answer is `2 6`.

## Example 2

```text
4
31000 30000 29000
30500 30500 28500
30000 29000 30000
29000 31000 29000
```

The lap times are 90000, 89500, 89000 and 89000. Laps 1, 2 and 3 each beat everything before them. Lap 4 only equals lap 3, so it doesn't count.

For the sectors: lap 1 gets 3. Lap 2 improves sector 1 (30500 beats 31000) and sector 3 (28500), so 2 more. Lap 3 improves sector 1 (30000) and sector 2 (29000), 2 more. Lap 4 improves only sector 1 (29000), 1 more. That's 8.

The answer is `3 8`.
