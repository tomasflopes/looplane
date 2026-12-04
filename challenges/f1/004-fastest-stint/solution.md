# A sliding window that resets

Keep the total of the last `K` laps as you go. Add each new lap, and once the window holds more than `K` laps, subtract the lap that drops out. A pit stop empties the window completely, so the next stint starts from nothing.

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
int n = in.nextInt();
int[] stintLaps = new int[n];  // laps of the current stint
int length = 0;
long window = 0;
long best = Long.MAX_VALUE;
for (int i = 0; i < n; i++) {
  String entry = in.next();
  if (entry.equals("P")) {
    length = 0;
    window = 0;
    continue;
  }
  int lap = Integer.parseInt(entry);
  stintLaps[length] = lap;
  length++;
  window += lap;
  if (length > k) window -= stintLaps[length - 1 - k];
  if (length >= k) best = Math.min(best, window);
}
System.out.println(best);
```

`length >= k` stops a short stint from producing a "window" of fewer than `K` laps. Each lap is added once and removed once, so this is **O(n)**. Restarting a fresh sum for every possible starting lap would be **O(n × K)**.
