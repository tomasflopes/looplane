# Count departures with a division

## The idea

The timetable can run for 10¹⁵ minutes, so listing the departures is out of the question. The pattern is regular though: `S`, `S + P`, `S + 2P`, and so on. You can count them with one division.

**Departures up to a minute `L`.** If `L` is at least `S`, the buses at `S`, `S + P`, ... up to `L` number `(L - S) / P + 1` (integer division). The `+ 1` counts the first bus. If `L` is before `S`, there are none.

**Which `L`.** A line stops after minute `E`, and the planners look at minutes up to `T`. So the last minute that counts for this line is `min(E, T)`.

**A bus at exactly `T`.** That happens when the line is still running (`T <= E`), the first bus has left (`T >= S`) and `T - S` is a multiple of `P`.

Do this for every line and add up the results.

## Tracing the example

Example 2 has `T = 30` and three lines.

| Line (P, S, E) | Last minute      | Count                | Bus at 30?                 |
| -------------- | ---------------- | -------------------- | -------------------------- |
| 5, 0, 20       | min(20, 30) = 20 | (20 - 0) / 5 + 1 = 5 | no, closed                 |
| 4, 2, 100      | 30               | (30 - 2) / 4 + 1 = 8 | yes, 28 is a multiple of 4 |
| 6, 0, 30       | 30               | (30 - 0) / 6 + 1 = 6 | yes                        |

That is 5 + 8 + 6 = 19 departures and 2 at minute 30. The answer is 2 × 19 = `38`.

## The code

```java
Scanner in = new Scanner(System.in);
long t = in.nextLong();
int atT = 0;
long total = 0;
while (in.hasNextLong()) {
  long every = in.nextLong(), first = in.nextLong(), end = in.nextLong();
  long last = Math.min(end, t);          // the last minute that counts for this line
  if (last >= first) total += (last - first) / every + 1;
  if (t <= end && t >= first && (t - first) % every == 0) atT++;
}
System.out.println(atT * total);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Every number is a `long`. The two classic slips are leaving out the `+ 1` and counting a bus at `T` for a line that has already closed. A line that has not opened by minute `T` must also be skipped, which is what the `last >= first` and `t >= first` checks do.

The work is **O(n)**, one step per line, however far away `T` is.
