# Spotting where a run starts

A new episode starts on a fever reading whose run counter is still 0, which means the reading before it was normal. Count those starts, and track the length of the current run to find the longest.

```java
Scanner in = new Scanner(System.in).useLocale(Locale.US);
int n = in.nextInt();
int episodes = 0, run = 0, longest = 0;
for (int i = 0; i < n; i++) {
  double temperature = in.nextDouble();
  if (temperature >= 38.0) {
    if (run == 0) episodes++;
    run++;
    longest = Math.max(longest, run);
  } else {
    run = 0;
  }
}
System.out.println(episodes + " " + longest);
```

`useLocale(Locale.US)` makes `nextDouble` read a dot as the decimal point, even on a computer set to Portuguese. One loop answers both questions. **O(n)** time, **O(1)** extra space.
