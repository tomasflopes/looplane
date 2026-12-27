# Four counters

## The idea

Make four counters, one per base, and go through the strand one letter at a time. For each letter, add 1 to the matching counter. A `switch` on the character picks the right counter.

The four counts always add up to the length of the strand, which is a quick way to check your program. At the end, combine them into the one number the statement asks for.

## Tracing the example

For `ACGTTA`:

| Letter | A   | C   | G   | T   |
| ------ | --- | --- | --- | --- |
| start  | 0   | 0   | 0   | 0   |
| A      | 1   | 0   | 0   | 0   |
| C      | 1   | 1   | 0   | 0   |
| G      | 1   | 1   | 1   | 0   |
| T      | 1   | 1   | 1   | 1   |
| T      | 1   | 1   | 1   | 2   |
| A      | 2   | 1   | 1   | 2   |

The answer is 2 × 1 + 1 × 2 + 1 × 3 + 2 × 4 = `15`.

## The code

```java
Scanner in = new Scanner(System.in);
String strand = in.next();
int a = 0, c = 0, g = 0, t = 0;
for (char base : strand.toCharArray()) {
  switch (base) {
    case 'A' -> a++;
    case 'C' -> c++;
    case 'G' -> g++;
    case 'T' -> t++;
    default -> { }
  }
}
System.out.println(a + 2 * c + 3 * g + 4 * t);
```

## Worth knowing

The strand is read as one `String`, so use `next()`, which reads up to the first space, not `nextInt()`. One pass: **O(n)** time.
