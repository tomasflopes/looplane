# Remember the best star so far

## The idea

Read the stars one at a time and remember two things: the best brightness so far and the position where it was seen. Every new star is compared with the remembered brightness. If it is **strictly** brighter, it replaces both values.

Using a strict `>` is what gives the first star on a tie. A later star with the same brightness is not brighter, so it changes nothing.

The best brightness starts at 0. Every real brightness is at least 1, so the first star always replaces it.

## Tracing the example

For `12 40 7 40 19`:

| Position | Brightness | Brighter than 40?   | Best so far |
| -------- | ---------- | ------------------- | ----------- |
| 1        | 12         | starts at 0, so yes | 12 at 1     |
| 2        | 40         | yes                 | 40 at 2     |
| 3        | 7          | no                  | 40 at 2     |
| 4        | 40         | no, only equal      | 40 at 2     |
| 5        | 19         | no                  | 40 at 2     |

The answer is `40 2`.

## The code

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int best = 0, where = 0;
for (int i = 1; i <= n; i++) {
  int brightness = in.nextInt();
  if (brightness > best) {
    best = brightness;
    where = i;
  }
}
System.out.println(best + " " + where);
```

## Worth knowing

The loop counts `i` from 1, so it is already the position the answer asks for. Each star is read once, so the program takes **O(n)** time.
