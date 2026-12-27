# Four records tracked at the same time

## The idea

There are two independent questions for every lap, so keep four "best so far" numbers: one for the lap time and one for each of the three sectors. The sector bests live in an array of three, which lets one small loop handle all of them.

For each new lap:

1. Add the three sector times to get the lap time. If it is strictly smaller than the best lap so far, that lap is a personal best. Count it and update the best.
2. For each sector, if the time is strictly smaller than the best for that sector, it is purple. Count it and update that sector's best.

Both bests start at a huge value, so the first lap beats all of them. That gives the "first lap is always a personal best with three purple sectors" rule without any special case.

## Tracing the example

Example 1 has four laps.

| Lap | Lap time | Best lap before | Personal best? | Sectors that beat their best |
| --- | -------- | --------------- | -------------- | ---------------------------- |
| 1   | 90000    | none            | yes            | 1, 2, 3                      |
| 2   | 90000    | 90000           | no, equal      | 1                            |
| 3   | 90000    | 90000           | no, equal      | 2                            |
| 4   | 89650    | 90000           | yes            | 3                            |

That is 2 personal bests and 3 + 1 + 1 + 1 = 6 purple sectors, so the answer is 2 × 6 = `12`.

## The code

```java
Scanner in = new Scanner(System.in);
int[] bestSector = {Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE};
int bestLap = Integer.MAX_VALUE;
int pbLaps = 0, purple = 0;
while (in.hasNextInt()) {
  int[] sector = {in.nextInt(), in.nextInt(), in.nextInt()};
  int total = sector[0] + sector[1] + sector[2];
  if (total < bestLap) {
    bestLap = total;
    pbLaps++;
  }
  for (int s = 0; s < 3; s++) {
    if (sector[s] < bestSector[s]) {
      bestSector[s] = sector[s];
      purple++;
    }
  }
}
System.out.println(pbLaps * purple);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The two checks do not depend on each other. Lap 2 is not a personal best, yet it still has a purple sector. Use `<` and never `<=`, because matching a record does not break it.

The program makes one pass over the laps, so it takes **O(laps)** time.
