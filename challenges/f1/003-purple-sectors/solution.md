# Four running bests

You need four "best so far" values at once: one for the whole lap and one for each sector. An array of three holds the sector bests, so the same small loop handles all three sectors.

```java
Scanner in = new Scanner(System.in);
int laps = in.nextInt();
int[] bestSector = {Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE};
int bestLap = Integer.MAX_VALUE;
int pbLaps = 0, purple = 0;
for (int i = 0; i < laps; i++) {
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
System.out.println(pbLaps + " " + purple);
```

The lap and sector checks are independent: a lap can be a personal best without a single purple sector, if its time is spread evenly across all three. **O(laps)** time.
