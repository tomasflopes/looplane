# Faulty Odometer

The [odometer](https://en.wikipedia.org/wiki/Odometer) is the counter on a car's dashboard that shows how many kilometres it has driven. A batch of cars was fitted with a faulty one: it **never shows the digit 4**. Whenever the next number would contain a 4, it skips ahead to the next number that doesn't.

So the odometer counts like this:

```text
0 1 2 3 5 6 7 8 9 10 11 12 13 15 16 … 38 39 50 51 …
```

After 3 it shows 5, after 13 it shows 15 and after 39 it jumps all the way to 50, because 40 to 49 all contain a 4. The car itself drives normally: each step on the odometer is still one real kilometre. That means the reading is always more than the real distance.

For example, a reading of `15` means the odometer has stepped through 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13 and 15. That's 13 steps, so the car has really driven 13 km.

You have the odometer readings of a whole fleet. How many kilometres has the fleet really driven in total?

## Input

The first line says how many cars there are. Each line after that is one reading. Readings can have up to 16 digits and none of them contains a 4.

## Output

The total real distance in km. It can be bigger than an [`int`](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html) holds, so use a `long`.

## Example 1

```text
5
3
5
15
39
100
```

| Reading | Real km |
| ------- | ------- |
| 3       | 3       |
| 5       | 4       |
| 15      | 13      |
| 39      | 35      |
| 100     | 81      |

3 + 4 + 13 + 35 + 81 = 136. The answer is `136`.

## Example 2

```text
4
9
10
20
53
```

The real distances are 8, 9, 18 and 39. The answer is `74`.
