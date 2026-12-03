# Remembering where, not just what

This is like finding a maximum, but you keep the **position** of the best value instead of the value itself.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int bestStop = 1;
int bestCount = -1;
for (int stop = 1; stop <= n; stop++) {
  int count = in.nextInt();
  if (count > bestCount) {
    bestCount = count;
    bestStop = stop;
  }
}
System.out.println(bestStop);
```

Using `>` rather than `>=` keeps the first stop when there is a tie. **O(n)** time, **O(1)** extra space.
