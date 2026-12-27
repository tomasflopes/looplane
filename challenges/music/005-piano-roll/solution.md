# Close a note on a 0, a 2, or the end of the row

## The idea

Go through each row from left to right and keep `length`, the length of the note that is open right now (0 when there is none).

Look at each cell:

- A `0` or a `2` **closes** the current note. Compare `length` with the longest so far, then set it to 0.
- A `0` is silence, so nothing else happens. Move on.
- Any other cell (a `1` or a `2`) is sounding. If `length` is 0, a new note starts here, so count it. Then add 1 to `length`.

Because a `2` first closes the old note and then starts a new one, a struck cell always begins a fresh note, even right after a `1`.

**The end of the row.** The last note has no `0` after it to close it. A neat trick is to pretend the row has one extra `0` at the end: loop `c` up to `C` and treat `c == C` as a `0`. The same code closes the last note.

**Chords** need the other direction. For each column, count the cells that are not 0, and count the column when that is 3 or more.

## Tracing the example

Example 2:

```text
2 2 2
1 1 1
0 1 2
```

- Row 1: every `2` closes the previous note and starts a new one. 3 notes of length 1.
- Row 2: one note of length 3.
- Row 3: the `0` is silence, the `1` starts a note, the `2` closes it (length 1) and starts another, and the extra `0` closes that. 2 notes.

That is 6 notes, and the longest is 3.

For the columns: column 1 has 2 sounding cells, columns 2 and 3 have 3 each. So 2 chords. The answer is 6 × 3 × 2 = `36`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] g = lines.toArray(new int[0][]);
int R = g.length, C = g[0].length;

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
System.out.println(notes * longest * chords);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

Rows decide the notes and columns decide the chords, so the code has two separate passes over the grid. Each cell is read once per pass, so the total is **O(R × C)**.
