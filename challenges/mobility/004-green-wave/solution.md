# Simulating with the modulo operator

Keep the current time and position. Driving to the next light adds the distance to the time. The modulo gives the light's **phase**: how far it is into its cycle. If the phase is in the red part, the wait is whatever is left of the cycle, `(g + r) - phase`.

```java
Scanner in = new Scanner(System.in);
int length = in.nextInt();
int n = in.nextInt();
long time = 0;
int at = 0;
for (int i = 0; i < n; i++) {
  int position = in.nextInt();
  int green = in.nextInt();
  int red = in.nextInt();
  int offset = in.nextInt();
  time += position - at;
  at = position;
  long phase = (time + offset) % (green + red);
  if (phase >= green) {
    time += green + red - phase;
  }
}
time += length - at;
System.out.println(time);
```

Waiting changes the arrival time at **every** later light, which is why this has to be simulated in order rather than worked out light by light. Use `long` for the time: with hundreds of lights and long waits, the numbers grow quickly. **O(n)** time.
