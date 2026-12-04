# Describing a string by its shape

Check the shape first: 8 characters with hyphens in positions 2 and 5. Then turn each pair into one letter, `L` for two capitals or `D` for two digits, which gives a short "layout" string like `LDD`. A plate is valid only if its layout is one of the four allowed ones.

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
  int n = in.nextInt();
  int invalid = 0;
  for (int i = 0; i < n; i++) {
    if (!valid(in.next())) invalid++;
  }
  System.out.println(invalid);
}
```

Checking the length **before** reading `charAt(2)` and `charAt(5)` matters: on a 6-character plate, `charAt(6)` would crash. `Character.isUpperCase` would also accept letters like `É`, which is why the letter test compares with `'A'` and `'Z'`. **O(n)** time.
