# Slide the pattern along the strand

## The idea

Slide the pattern along the strand. At every starting position `i`, check whether the strand's next `pattern.length()` letters equal the pattern. If they do, add the position `i + 1` to the sum.

Which starting positions are possible? The pattern needs room to fit, so `i` goes from 0 up to `strand.length() - pattern.length()`. Because you step forward by just one position, overlapping matches are found too.

`strand.startsWith(pattern, i)` checks the letters starting at position `i` for you. Writing it as a small inner loop that compares letter by letter works the same.

## Tracing the example

Example 2: the pattern `AA` and the strand `AAAA`. The pattern is 2 letters long, so `i` runs from 0 to 2.

| i   | Letters at i | Match?          | Sum |
| --- | ------------ | --------------- | --- |
| 0   | AA           | yes, position 1 | 1   |
| 1   | AA           | yes, position 2 | 3   |
| 2   | AA           | yes, position 3 | 6   |

The answer is 1 + 2 + 3 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
String pattern = in.next();
String strand = in.next();
int sum = 0;
for (int i = 0; i + pattern.length() <= strand.length(); i++) {
  if (strand.startsWith(pattern, i)) {
    sum += i + 1;
  }
}
System.out.println(sum);
```

## Worth knowing

The loop condition `i + pattern.length() <= strand.length()` stops before the pattern would run off the end of the strand. Positions are shown from 1, so the sum uses `i + 1`.

For every start the check looks at at most as many letters as the pattern has, so the work is **O(n × pattern length)**.
