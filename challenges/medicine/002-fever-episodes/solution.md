# Spot where each fever run begins

## The idea

You need two numbers from one pass: how many runs of fever readings there are, and how long the longest is.

Keep a counter `run`, the number of fever readings in a row ending at the current reading.

- If the reading is a fever (38.0 or more), the run gets longer. If `run` was 0 just before, the previous reading was normal (or this is the first one), so a **new episode** starts here: add 1 to `episodes`. After that, `run++` and update `longest` if this run is the longest so far.
- If the reading is normal, the episode is over, so set `run = 0`.

The `run == 0` test is the whole trick. It recognises the first reading of an episode without having to remember the reading before it.

## Tracing the example

Example 1: `36.8 38.0 38.4 37.9 39.1 38.2 38.0 37.0`.

| Reading | Fever? | run after | episodes | longest |
| ------- | ------ | --------- | -------- | ------- |
| 36.8    | no     | 0         | 0        | 0       |
| 38.0    | yes    | 1         | 1        | 1       |
| 38.4    | yes    | 2         | 1        | 2       |
| 37.9    | no     | 0         | 1        | 2       |
| 39.1    | yes    | 1         | 2        | 2       |
| 38.2    | yes    | 2         | 2        | 2       |
| 38.0    | yes    | 3         | 2        | 3       |
| 37.0    | no     | 0         | 2        | 3       |

The answer is 2 × 3 = `6`.

## The code

```java
Scanner in = new Scanner(System.in).useLocale(Locale.US);
int episodes = 0, run = 0, longest = 0;
while (in.hasNextDouble()) {
  double temperature = in.nextDouble();
  if (temperature >= 38.0) {
    if (run == 0) episodes++;
    run++;
    longest = Math.max(longest, run);
  } else {
    run = 0;
  }
}
System.out.println(episodes * longest);
```

`hasNextDouble()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The readings have a decimal point, so read them with `nextDouble`. `useLocale(Locale.US)` makes sure a dot is understood as the decimal separator even on a computer set to a language that uses a comma. A reading of exactly 38.0 is a fever, so the test is `>= 38.0`.

One pass answers both questions, so the work is **O(n)**.
