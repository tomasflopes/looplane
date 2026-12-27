# Turn each result into points

## The idea

Each result is a word, so read it as a `String` and take it apart. There are three cases, and the order of the checks matters:

1. If the word is `DNF`, the race scores nothing. Skip to the next race.
2. Otherwise, if the word ends with `F`, the driver set the fastest lap. Remember that, then cut the `F` off the end so only the position is left.
3. Turn the remaining digits into a number with `Integer.parseInt`.

The points table is stored in an array, with 1st place at index 0. A driver in position `p` gets `points[p - 1]`, but only when `p` is 10 or less. The fastest-lap bonus belongs in that same check, which is how the "top 10 only" rule is applied.

## Tracing the example

Take example 1: `1F 3 DNF 12F 10F 2`.

| Result | Fastest lap? | Position | In top 10? | Points |
| ------ | ------------ | -------- | ---------- | ------ |
| `1F`   | yes          | 1        | yes        | 25 + 1 |
| `3`    | no           | 3        | yes        | 15     |
| `DNF`  | skipped      |          |            | 0      |
| `12F`  | yes          | 12       | no         | 0      |
| `10F`  | yes          | 10       | yes        | 1 + 1  |
| `2`    | no           | 2        | yes        | 18     |

The total is 26 + 15 + 0 + 0 + 2 + 18 = 61.

## The code

```java
int[] points = {25, 18, 15, 12, 10, 8, 6, 4, 2, 1};
Scanner in = new Scanner(System.in);
int total = 0;
while (in.hasNext()) {
  String result = in.next();
  if (result.equals("DNF")) continue;
  boolean fastest = result.endsWith("F");
  String digits = fastest ? result.substring(0, result.length() - 1) : result;
  int position = Integer.parseInt(digits);
  if (position <= 10) {
    total += points[position - 1];
    if (fastest) total += 1;
  }
}
System.out.println(total);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

`continue` jumps straight to the next loop turn, which is how `DNF` is skipped. The bonus point is added inside the `position <= 10` block. If you put it outside, `12F` would wrongly score a point.

Each race is handled once, so the program takes **O(n)** time.
