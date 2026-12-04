# Close a note on 0, 2, or the end of the row

Walk each row from left to right and keep the length of the current note. Any `0` or `2` **ends** the current note, so check the longest there and reset the length. A non-zero cell then either starts a note (when the length is 0) or extends one.

Handling the end of the row is the classic bug. A trick is to pretend there is one extra `0` after the last column, so the last note is closed by the same code.

Chords are a separate pass over the **columns**: count the non-zero cells in each.

```java
Scanner in = new Scanner(System.in);
int R = in.nextInt(), C = in.nextInt();
int[][] g = new int[R][C];
for (int r = 0; r < R; r++)
  for (int c = 0; c < C; c++) g[r][c] = in.nextInt();

int notes = 0, longest = 0;
for (int r = 0; r < R; r++) {
  int length = 0;
  for (int c = 0; c <= C; c++) {
    int cell = c < C ? g[r][c] : 0;
    if (cell == 0 || cell == 2) {
      longest = Math.max(longest, length);
      length = 0;
    }
    if (cell == 0) continue;
    if (length == 0) notes++;
    length++;
  }
}

int chords = 0;
for (int c = 0; c < C; c++) {
  int sounding = 0;
  for (int r = 0; r < R; r++) if (g[r][c] != 0) sounding++;
  if (sounding >= 3) chords++;
}
System.out.println(notes + " " + longest + " " + chords);
```

**O(R × C)** time: each cell is read once per pass.
