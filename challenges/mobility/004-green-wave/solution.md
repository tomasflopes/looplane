# Drive, and wait at every red light

## The idea

The car is simulated light by light. Keep the current `time`, and remember the position `at` where the car is.

For each light:

1. Drive to it. That takes `position - at` seconds, so add that to `time`.
2. Work out where the light is in its cycle: `phase = (time + offset) % (green + red)`. If `phase` is less than `green`, the light is green and the car goes through.
3. Otherwise the light is red, and it turns green when the cycle ends, which is `green + red - phase` seconds from now. Add that to `time`.

After the last light, drive the rest of the way to the end of the avenue.

The order of the lights matters, because every wait pushes back the arrival at all later lights. That is why you can't solve each light on its own. You have to carry the time forward.

## Tracing the example

Example 1 has an avenue of length 100.

| Light             | Arrive | Phase               | Colour | Wait         | Leaves at |
| ----------------- | ------ | ------------------- | ------ | ------------ | --------- |
| 1 (20, 10, 20, 0) | 20     | (20 + 0) % 30 = 20  | red    | 30 - 20 = 10 | 30        |
| 2 (50, 15, 15, 5) | 60     | (60 + 5) % 30 = 5   | green  | 0            | 60        |
| 3 (80, 5, 25, 10) | 90     | (90 + 10) % 30 = 10 | red    | 30 - 10 = 20 | 110       |

Then the last 20 seconds to the end give 130.

## The code

```java
Scanner in = new Scanner(System.in);
int length = in.nextInt();
long time = 0;
int at = 0;
while (in.hasNextInt()) {
  int position = in.nextInt();
  int green = in.nextInt();
  int red = in.nextInt();
  int offset = in.nextInt();
  time += position - at;
  at = position;
  long phase = (time + offset) % (green + red);
  if (phase >= green) {
    time += green + red - phase;
  }
}
time += length - at;
System.out.println(time);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The comparison is `phase >= green` for red, because the green part is `0` up to `green - 1`. At `phase == green` the light has just turned red. Keep the time in a `long`, since hundreds of waits add up fast.

The work is one step per light, so **O(n)**.
