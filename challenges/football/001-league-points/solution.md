# Characters with a value

Loop over the characters of the string and turn each one into points. A `switch` reads well when every case is a different value.

```java
Scanner in = new Scanner(System.in);
String results = in.next();
int points = 0;
for (char r : results.toCharArray()) {
  switch (r) {
    case 'W' -> points += 3;
    case 'D' -> points += 1;
    default -> { }
  }
}
System.out.println(points);
```

Notice the single quotes: `'W'` is a `char`, while `"W"` is a `String`. **O(n)** time, **O(1)** extra space.
