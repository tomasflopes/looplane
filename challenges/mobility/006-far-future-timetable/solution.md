# Count with division

The minutes a line leaves at form a simple pattern, so you can count them without listing them. Up to some last minute `L`, the buses leave at `S`, `S + P`, … and the number of them is:

```text
(L − S) / P + 1
```

with integer division. The last minute that counts is `T` or `E`, whichever comes first. A bus leaves at exactly `T` if the line is still running and `T − S` is a multiple of `P`.

```java
Scanner in = new Scanner(System.in);
long t = in.nextLong();
int n = in.nextInt();
int atT = 0;
long total = 0;
for (int i = 0; i < n; i++) {
  long every = in.nextLong(), first = in.nextLong(), end = in.nextLong();
  long last = Math.min(end, t);
  if (last >= first) total += (last - first) / every + 1;
  if (t <= end && (t - first) % every == 0) atT++;
}
System.out.println(atT + " " + total);
```

Two traps: forgetting the `+ 1` for the first bus, and counting a retired line's bus at minute `T`. **O(n)** time, whatever `T` is.
