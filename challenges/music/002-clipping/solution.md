# Count the start of each run

Keep the length of the current run of clipped samples. A clipped sample adds 1 to it, and any other sample resets it to 0. An event starts exactly when the run goes from 0 to 1, so count those moments. The longest event is the largest run you ever see.

```java
Scanner in = new Scanner(System.in);
int limit = in.nextInt();
int n = in.nextInt();
int events = 0, longest = 0, run = 0;
for (int i = 0; i < n; i++) {
  int sample = in.nextInt();
  if (Math.abs(sample) >= limit) {
    run++;
    if (run == 1) events++;
    longest = Math.max(longest, run);
  } else {
    run = 0;
  }
}
System.out.println(events + " " + longest);
```

Two traps: checking only `sample >= limit` misses the negative side, and counting every clipped sample counts each event many times. **O(n)** time.
