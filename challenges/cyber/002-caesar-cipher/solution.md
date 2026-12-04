# Letters are numbers

A `char` in Java is a number, and `'A'` to `'Z'` are consecutive. So `letter - 'A'` gives a position from 0 to 25. Subtract the shift, wrap round with `%`, and turn it back into a letter.

```java
Scanner in = new Scanner(System.in);
int shift = Integer.parseInt(in.nextLine().trim());
String cipher = in.nextLine();

StringBuilder plain = new StringBuilder();
for (char c : cipher.toCharArray()) {
  if (c >= 'A' && c <= 'Z') {
    int position = (c - 'A' - shift + 26) % 26;
    plain.append((char) ('A' + position));
  } else {
    plain.append(c);
  }
}
System.out.println(plain);
```

The `+ 26` matters. In Java, `%` of a negative number is negative, so `(1 - 3) % 26` is `-2`, not `24`. Adding 26 first keeps the value positive. A `StringBuilder` avoids building a new `String` for every letter. **O(n)** time.
