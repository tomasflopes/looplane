# Check the shape of each plate

## The idea

Checking a plate in one step is hard, so split the job in two.

**First, the shape.** A valid plate has exactly 8 characters, with a hyphen at index 2 and another at index 5. Check the length before looking at those positions, because asking for `charAt(5)` on a short plate crashes the program.

**Then, the pairs.** The three pairs start at index 0, 3 and 6. Describe each pair with one letter: `L` if both characters are capital letters, `D` if both are digits. If a pair is neither, such as `A1` or `ab`, the plate is invalid right away.

That turns a plate into a short word like `LDD`. Only four words are allowed: `LDD`, `DLD`, `DDL` and `LDL`. Everything else, such as `LLD` or `DDD`, is a misread.

For capital letters, compare with `'A'` and `'Z'` directly. `Character.isUpperCase` would also accept letters such as `É`, which are not on a plate.

## Tracing the example

Take example 1.

| Plate      | Shape OK? | Layout                  | Valid?                    |
| ---------- | --------- | ----------------------- | ------------------------- |
| `AB-12-34` | yes       | LDD                     | yes                       |
| `12-AB-34` | yes       | DLD                     | yes                       |
| `AB-CD-12` | yes       | LLD                     | no, not an allowed layout |
| `12-34-56` | yes       | DDD                     | no                        |
| `ab-12-cd` | yes       | first pair is lowercase | no                        |
| `AB-12-CD` | yes       | LDL                     | yes                       |

Three plates are invalid, so the answer is `3`.

## The code

```java
static boolean bothLetters(char a, char b) {
  return a >= 'A' && a <= 'Z' && b >= 'A' && b <= 'Z';
}
static boolean bothDigits(char a, char b) {
  return Character.isDigit(a) && Character.isDigit(b);
}
static boolean valid(String p) {
  if (p.length() != 8 || p.charAt(2) != '-' || p.charAt(5) != '-') return false;
  String layout = "";
  for (int start = 0; start <= 6; start += 3) {
    char a = p.charAt(start), b = p.charAt(start + 1);
    if (bothLetters(a, b)) layout += "L";
    else if (bothDigits(a, b)) layout += "D";
    else return false;
  }
  return layout.equals("LDD") || layout.equals("DLD")
      || layout.equals("DDL") || layout.equals("LDL");
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int invalid = 0;
  while (in.hasNext()) {
    if (!valid(in.next())) invalid++;
  }
  System.out.println(invalid);
}
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The helper methods `bothLetters`, `bothDigits` and `valid` each do one small job. Splitting a problem into small functions like this makes it much easier to find a bug.

Every plate has a fixed length, so each check takes constant time and the total is **O(n)**.
