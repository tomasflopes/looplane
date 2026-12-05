# Give each letter its points

## The idea

Go through the letters of the string one at a time and add the points for each: `W` is 3, `D` is 1 and `L` is 0. A `switch` reads well when each case is a different value, and the `default` case, for `L`, does nothing.

`results.toCharArray()` turns the string into an array of characters that a `for` loop can walk through. Single quotes give a `char`: `'W'` is a character, while `"W"` is a whole `String`.

## Tracing the example

For `WWDLW`:

| Result | Points | Total |
| ------ | ------ | ----- |
| W      | 3      | 3     |
| W      | 3      | 6     |
| D      | 1      | 7     |
| L      | 0      | 7     |
| W      | 3      | 10    |

The answer is `10`.

## The code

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

## Worth knowing

The string is read once, so it takes **O(n)** time and a single counter of memory.
