# Check the shape, then the rules for each layout

## The idea

Start exactly like Plate Check: check the length and the hyphens, then describe each pair with `L` (two capital letters) or `D` (two digits). That gives a layout word such as `LDL`. A pair that is neither makes the plate invalid straight away.

Then the layout decides which extra rule applies.

**Older layouts (`LDD`, `DDL`, `DLD`).** Look at every character. If any of them is `K`, `W` or `Y`, the plate is invalid.

**The new layout (`LDL`).** The two letter pairs are `p.substring(0, 2)` and `p.substring(6, 8)`. The letters that matter for rule 2 are the second letter of each pair, at index 1 and index 7. Check the exception first: if either pair is the same vowel twice, the plate is valid. Otherwise the plate is invalid only when **both** of those letters are vowels.

Any other layout word, such as `LLD` or `DDD`, is invalid.

A small helper `isVowel(char c)` that compares `c` with the five vowels keeps the rule checks short and easy to read.

## Tracing the example

Take example 1.

| Plate      | Layout | Rule to check           | Valid?                  |
| ---------- | ------ | ----------------------- | ----------------------- |
| `AB-12-CD` | LDL    | ends `B`, `D`           | yes                     |
| `PA-12-TO` | LDL    | ends `A`, `O`           | no, both vowels         |
| `BO-34-LA` | LDL    | ends `O`, `A`           | no, both vowels         |
| `AA-56-TO` | LDL    | `AA` is a doubled vowel | yes                     |
| `PE-78-OO` | LDL    | `OO` is a doubled vowel | yes                     |
| `KW-12-34` | LDD    | contains `K`            | no                      |
| `12-34-WX` | DDL    | contains `W`            | no                      |
| `KY-90-WA` | LDL    | ends `Y`, `A`           | yes, `Y` is not a vowel |

Four plates are invalid, so the answer is `4`.

## The code (Java)

```java
static boolean isVowel(char c) {
  return c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U';
}
static boolean doubledVowel(char a, char b) {
  return isVowel(a) && a == b;
}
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
  if (layout.equals("LDD") || layout.equals("DDL") || layout.equals("DLD")) {
    for (int i = 0; i < p.length(); i++) {
      char c = p.charAt(i);
      if (c == 'K' || c == 'W' || c == 'Y') return false;
    }
    return true;
  }
  if (!layout.equals("LDL")) return false;
  if (doubledVowel(p.charAt(0), p.charAt(1))) return true;
  if (doubledVowel(p.charAt(6), p.charAt(7))) return true;
  return !(isVowel(p.charAt(1)) && isVowel(p.charAt(7)));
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

These rules are real. The IMT, which issues Portuguese plates, does not hand out `AA-00-AA` plates whose second and sixth characters (counting only letters and digits) are both vowels, unless one of the letter pairs is a repeated vowel. That is why you will never see a plate reading `PATO`, `BOLA` or `RATO`. The letters K, W and Y were first used on plates when this layout started in 2020.

Real plates have a few more special cases. For example, a short series in 1997 did use K, and some prefixes are kept for military vehicles. This challenge leaves those out.

Each plate has a fixed length, so each check takes constant time and the total is **O(n)**.
