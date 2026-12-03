# Sliding window

Adding up `K` laps from scratch at every starting point works, but it repeats a lot of work. Instead, keep the total of the current window. To move one lap to the right, add the lap that enters and subtract the lap that leaves.

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
int n = in.nextInt();
int[] laps = new int[n];
for (int i = 0; i < n; i++) laps[i] = in.nextInt();

long window = 0;
for (int i = 0; i < k; i++) window += laps[i];
long best = window;
for (int i = k; i < n; i++) {
  window += laps[i] - laps[i - k];
  best = Math.min(best, window);
}
System.out.println(best);
```

The sliding window takes **O(n)** time instead of **O(n × K)**. A `long` keeps the totals safe from overflow.
