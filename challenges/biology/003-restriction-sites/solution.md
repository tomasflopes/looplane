# Slide the pattern along the strand

## The idea

Slide the pattern along the strand. At every starting position `i`, check whether the strand's next `pattern.length()` letters equal the pattern. If they do, add 1 to the count, and remember `i + 1` if this is the first match.

Which starting positions are possible? The pattern needs room to fit, so `i` goes from 0 up to `strand.length() - pattern.length()`. Because you step forward by just one position, overlapping matches are found too.

`strand.startsWith(pattern, i)` checks the letters starting at position `i` for you. Writing it as a small inner loop that compares letter by letter works the same.

## Tracing the example

Example 2: the pattern `AA` and the strand `AAAA`. The pattern is 2 letters long, so `i` runs from 0 to 2.

| i   | Letters at i | Match?                         | Count |
| --- | ------------ | ------------------------------ | ----- |
| 0   | AA           | yes, first match at position 1 | 1     |
| 1   | AA           | yes                            | 2     |
| 2   | AA           | yes                            | 3     |

The answer is `3 1`.

## The code

```java
Scanner in = new Scanner(System.in);
String pattern = in.next();
String strand = in.next();
int count = 0, first = 0;
for (int i = 0; i + pattern.length() <= strand.length(); i++) {
  if (strand.startsWith(pattern, i)) {
    count++;
    if (first == 0) first = i + 1;
  }
}
System.out.println(count + " " + first);
```

## Worth knowing

The loop condition `i + pattern.length() <= strand.length()` stops before the pattern would run off the end of the strand. Positions are shown from 1, so the answer uses `i + 1`.

For every start the check looks at at most as many letters as the pattern has, so the work is **O(n × pattern length)**.
