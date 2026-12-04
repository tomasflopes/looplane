# Notes as numbers from 0 to 11

Turn each note into a number: `C` is 0, `C#` is 1, and so on up to `B` at 11. The letter gives the starting number, and a `#` or `b` after it adds or takes away 1. After adding `K`, wrap the result back into 0 to 11, then look the name up in an array of sharp names.

Java's `%` keeps the sign of the left side, so `-3 % 12` is `-3`. Adding 12 and taking `%` again makes it positive. Use `Math.floorMod` for the same result in one call.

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

`Cb` and `E#` never appear, but the code would handle them too: `Cb` gives -1, which wraps to `B`. **O(n)** time.
