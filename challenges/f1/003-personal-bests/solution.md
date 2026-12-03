# Running best

Walk through the laps in order and remember the best time so far. When a lap beats it, count it and make it the new best.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int best = Integer.MAX_VALUE;
int count = 0;
for (int i = 0; i < n; i++) {
  int lap = in.nextInt();
  if (lap < best) {
    best = lap;
    count++;
  }
}
System.out.println(count);
```

Starting `best` at `Integer.MAX_VALUE` makes the first lap count without a special case. This is **O(n)** time and **O(1)** extra space.
