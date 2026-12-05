# Notes as numbers from 0 to 11

## The idea

Turn each note into a number on the circle: `C` is 0, `C#` is 1, `D` is 2 and so on up to `B` at 11.

1. The letter gives the starting number. The array `letters = {0, 2, 4, 5, 7, 9, 11}` holds the values for `C D E F G A B`, and `"CDEFGAB".indexOf(letter)` picks the right one.
2. A `#` after the letter adds 1 and a `b` takes away 1.
3. Add `K`, then wrap the result back into 0 to 11.
4. Look up the name in the array of sharp names. That is why the output never shows flats.

The wrap needs care. Java's `%` keeps the sign of the left side, so `-3 % 12` is `-3`, not 9. `Math.floorMod(x, 12)` always gives a number from 0 to 11, whatever the sign of `x`. It also handles `K` bigger than 12, because going round more than once changes nothing.

## Tracing the example

Example 1 has `K = -3`.

| Note | Number | After -3 | Wrapped | Name |
| ---- | ------ | -------- | ------- | ---- |
| C    | 0      | -3       | 9       | A    |
| Eb   | 3      | 0        | 0       | C    |
| F#   | 6      | 3        | 3       | D#   |
| Bb   | 10     | 7        | 7       | G    |
| A    | 9      | 6        | 6       | F#   |

The answer is `A C D# G F#`.

Example 2 has `K = 14`. The note `Ab` is 8, and 8 + 14 = 22, which wraps to 10, `A#`.

## The code

```java
String[] sharps = {"C","C#","D","D#","E","F","F#","G","G#","A","A#","B"};
int[] letters = {0, 2, 4, 5, 7, 9, 11}; // C D E F G A B

Scanner in = new Scanner(System.in);
int k = Integer.parseInt(in.nextLine().trim());
String[] notes = in.nextLine().trim().split(" ");
StringBuilder out = new StringBuilder();
for (String note : notes) {
  int pitch = letters["CDEFGAB".indexOf(note.charAt(0))];
  if (note.length() > 1 && note.charAt(1) == '#') pitch++;
  if (note.length() > 1 && note.charAt(1) == 'b') pitch--;
  if (out.length() > 0) out.append(' ');
  out.append(sharps[Math.floorMod(pitch + k, 12)]);
}
System.out.println(out);
```

## Worth knowing

The notes are separated by spaces, so `split(" ")` gives them one by one, and a `StringBuilder` joins the answer with single spaces. The work is one step per note: **O(n)**.
