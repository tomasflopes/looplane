# Give each letter its value

## The idea

Go through the letters one at a time and add the value of each to a running total. A `switch` is a tidy way to say what each letter is worth, and `toCharArray()` turns the line into something a `for` loop can walk through.

Note that the letters are `char`s, so they are written with single quotes: `'C'` is a character, while `"C"` is a whole `String`.

## Tracing the example

For `CCURE`:

| Item | Value | Total |
| ---- | ----- | ----- |
| C    | 1     | 1     |
| C    | 1     | 2     |
| U    | 5     | 7     |
| R    | 20    | 27    |
| E    | 100   | 127   |

The answer is `127`.

## The code

```java
Scanner in = new Scanner(System.in);
String loot = in.next();
int total = 0;
for (char item : loot.toCharArray()) {
  switch (item) {
    case 'C' -> total += 1;
    case 'U' -> total += 5;
    case 'R' -> total += 20;
    case 'E' -> total += 100;
    case 'L' -> total += 500;
    default -> { }
  }
}
System.out.println(total);
```

## Worth knowing

The total stays well inside the range of an `int`. Each letter is looked at once, so the program takes **O(n)** time.
