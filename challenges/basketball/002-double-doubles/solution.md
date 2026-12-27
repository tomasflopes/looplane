# Count how many stats reach ten

## The idea

A single count answers both questions. For each game, look at its five numbers and count how many are 10 or more. Call that count `tens`.

- If `tens` is at least 2, the game is a double-double.
- If `tens` is at least 3, it is also a triple-double.

These are two separate `if` statements, not an `if` and an `else if`. A triple-double counts as a double-double too, so a game with `tens = 3` adds to both counters.

Use `>= 10`, because exactly 10 counts.

## Tracing the example

Example 1:

| Game | Stats         | `tens` | Double-double? | Triple-double? |
| ---- | ------------- | ------ | -------------- | -------------- |
| 1    | 25 10 3 1 0   | 2      | yes            | no             |
| 2    | 12 11 10 0 1  | 3      | yes            | yes            |
| 3    | 9 15 12 2 1   | 2      | yes            | no             |
| 4    | 30 4 9 1 1    | 1      | no             | no             |
| 5    | 10 10 10 10 0 | 4      | yes            | yes            |

That is 4 double-doubles and 2 triple-doubles. The answer is 4 × 2 = `8`.

## The code

```java
Scanner in = new Scanner(System.in);
int doubles = 0, triples = 0;
while (in.hasNextInt()) {
  int tens = 0;
  for (int s = 0; s < 5; s++) {
    if (in.nextInt() >= 10) tens++;
  }
  if (tens >= 2) doubles++;
  if (tens >= 3) triples++;
}
System.out.println(doubles * triples);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Every game has the same five stats, so the work is proportional to the number of games: **O(n)**.
