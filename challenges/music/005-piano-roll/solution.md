# Two directions through one grid

The two questions read the grid in different directions. Notes live along **rows**: a note starts at a `1` that is either in the first column or comes right after a `0`. The busiest moment is about **columns**: add up each column.

```java
Scanner in = new Scanner(System.in);
int pitches = in.nextInt();
int steps = in.nextInt();
int[][] roll = new int[pitches][steps];
for (int p = 0; p < pitches; p++)
  for (int t = 0; t < steps; t++)
    roll[p][t] = in.nextInt();

int notes = 0;
for (int p = 0; p < pitches; p++) {
  for (int t = 0; t < steps; t++) {
    boolean starts = roll[p][t] == 1 && (t == 0 || roll[p][t - 1] == 0);
    if (starts) notes++;
  }
}

int busiest = 0, most = -1;
for (int t = 0; t < steps; t++) {
  int sounding = 0;
  for (int p = 0; p < pitches; p++) sounding += roll[p][t];
  if (sounding > most) {
    most = sounding;
    busiest = t;
  }
}
System.out.println(notes + " " + (busiest + 1));
```

Counting where runs **start** is simpler than tracking whole runs: each note has exactly one start. The `t == 0` check comes first, so `roll[p][t - 1]` is never read outside the grid. **O(pitches × steps)** time.
