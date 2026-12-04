# A counter that resets

Count matches in the current run, reset the counter on every loss, and remember the largest value it reached.

```java
Scanner in = new Scanner(System.in);
String results = in.next();
int current = 0;
int best = 0;
for (char r : results.toCharArray()) {
  if (r == 'L') {
    current = 0;
  } else {
    current++;
  }
  best = Math.max(best, current);
}
System.out.println(best);
```

Two different letters (`W` and `D`) keep the run going, so it is simpler to test for the one letter that stops it. **O(n)** time, **O(1)** extra space.
