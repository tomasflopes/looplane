# Read the shots as text

## The idea

The shots are a mix of the letter `X` and digits, so you can't read them all with `nextInt()`. It would crash on the first `X`. Read each shot as a `String` instead.

Then decide what each one is worth. `X` is a miss and adds nothing. Any other symbol is `1`, `2` or `3`, which is exactly its value in points, so `Integer.parseInt(shot)` turns it into the number to add.

## Tracing the example

For `X 2 3 1 X 2`:

| Shot | Points | Total |
| ---- | ------ | ----- |
| X    | 0      | 0     |
| 2    | 2      | 2     |
| 3    | 3      | 5     |
| 1    | 1      | 6     |
| X    | 0      | 6     |
| 2    | 2      | 8     |

The answer is `8`.

## The code

```java
Scanner in = new Scanner(System.in);
int points = 0;
while (in.hasNext()) {
  String shot = in.next();
  if (!shot.equals("X")) {
    points += Integer.parseInt(shot);
  }
}
System.out.println(points);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

Whenever the input mixes numbers and text, read it as text and convert the parts you need yourself. This takes **O(n)** time.
