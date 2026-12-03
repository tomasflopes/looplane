# A lookup table and an accumulator

Put the points table in an array. Position `p` scores `points[p - 1]` when `p` is 10 or less, and nothing otherwise.

```java
int[] points = {25, 18, 15, 12, 10, 8, 6, 4, 2, 1};
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int total = 0;
for (int i = 0; i < n; i++) {
  int position = in.nextInt();
  if (position <= 10) {
    total += points[position - 1];
  }
}
System.out.println(total);
```

This is **O(n)** time and uses **O(1)** extra space. A lookup table is often simpler than a long chain of `if` statements.
