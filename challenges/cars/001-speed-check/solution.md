# Count the speeds above the limit

## The idea

Read the limit first, then go through the speeds one at a time. Each time a speed is larger than the limit, add 1 to a counter. At the end, the counter is the answer.

The only decision is the comparison. "Over the limit" means strictly greater, so a car at exactly 50 with a limit of 50 is not counted. Use `>`, not `>=`.

## Tracing the example

With a limit of 50 and speeds `48 52 50 61 35 51`:

| Speed | Over 50? | Counter |
| ----- | -------- | ------- |
| 48    | no       | 0       |
| 52    | yes      | 1       |
| 50    | no       | 1       |
| 61    | yes      | 2       |
| 35    | no       | 2       |
| 51    | yes      | 3       |

The answer is `3`.

## The code

```java
Scanner in = new Scanner(System.in);
int limit = in.nextInt();
int speeding = 0;
while (in.hasNextInt()) {
  if (in.nextInt() > limit) {
    speeding++;
  }
}
System.out.println(speeding);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Every speed is checked once, so it takes **O(n)** time and a few variables of memory. You don't need to store the speeds.
