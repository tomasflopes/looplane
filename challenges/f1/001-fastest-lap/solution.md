# Keep the smallest number you have seen

## The idea

You can't look at all the laps at once, so read them one by one and remember a single number: the fastest lap so far. Every new lap is compared with it. If the new lap is smaller, it replaces the remembered one. When the laps run out, the remembered number is the answer.

The remembered number needs a starting value that any real lap will beat. `Integer.MAX_VALUE`, the biggest `int` Java has, does that job, so the very first lap always replaces it.

## Tracing the example

Take the example `92031 88412 95120 90007 91555`.

| Lap read | Fastest so far |
| -------- | -------------- |
| start    | huge           |
| 92031    | 92031          |
| 88412    | 88412          |
| 95120    | 88412          |
| 90007    | 88412          |
| 91555    | 88412          |

Only 92031 and 88412 changed the fastest lap. The answer is `88412`.

## The code

```java
Scanner in = new Scanner(System.in);
int fastest = Integer.MAX_VALUE;
while (in.hasNextInt()) {
  int lap = in.nextInt();
  if (lap < fastest) {
    fastest = lap;
  }
}
System.out.println(fastest);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The loop touches each lap once and keeps one extra number, so it takes **O(n)** time and **O(1)** extra memory. You don't need to sort the list: sorting would do far more work just to find one value.
