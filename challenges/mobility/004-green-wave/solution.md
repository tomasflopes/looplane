# Counting runs

Keep a counter for the current run of greens. It goes up on every `G` and drops back to zero on anything else. Remember the largest value it ever reached.

```java
Scanner in = new Scanner(System.in);
String signal = in.next();
int current = 0;
int longest = 0;
for (char light : signal.toCharArray()) {
  if (light == 'G') {
    current++;
  } else {
    current = 0;
  }
  longest = Math.max(longest, current);
}
System.out.println(longest);
```

Updating `longest` inside the loop matters: if the string ends on a green run, there is no later non-green character to trigger the check. **O(n)** time.
