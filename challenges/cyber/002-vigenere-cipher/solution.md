# Shift every letter back, with a separate index for the key

## The idea

Decoding one letter is a small calculation. Number the letters `A = 0` up to `Z = 25`. If the message letter is `c` and the key letter gives a shift of `s`, the original letter has the number `(c - s)` wrapped round the alphabet. Subtracting can give a negative number, so add 26 before taking `% 26`: `(c - 'A' - shift + 26) % 26`.

The key needs its own index, `k`. Every time you decode a letter, take the key letter at `k % key.length()` and then add 1 to `k`. The `%` is what makes the keyword start again when it runs out.

Spaces are copied straight to the output and do **not** move `k`. If you used the message index for the key as well, every space would use up a key letter and the rest of the message would come out as nonsense.

## Tracing the example

Key `KEY`, message `RIJVS UYVJN`.

| Message letter | Key letter | Shift | Decoded                      |
| -------------- | ---------- | ----- | ---------------------------- |
| R              | K          | 10    | H                            |
| I              | E          | 4     | E                            |
| J              | Y          | 24    | L (J is 9, 9 - 24 + 26 = 11) |
| V              | K          | 10    | L                            |
| S              | E          | 4     | O                            |
| (space)        |            |       | space, key index stays       |
| U              | Y          | 24    | W                            |
| Y              | K          | 10    | O                            |
| V              | E          | 4     | R                            |
| J              | Y          | 24    | L                            |
| N              | K          | 10    | D                            |

The answer is `HELLO WORLD`.

## The code

```java
Scanner in = new Scanner(System.in);
String key = in.nextLine().trim();
String cipher = in.nextLine();

StringBuilder plain = new StringBuilder();
int k = 0;
for (char c : cipher.toCharArray()) {
  if (c == ' ') {
    plain.append(' ');
    continue;
  }
  int shift = key.charAt(k % key.length()) - 'A';
  k++;
  int position = (c - 'A' - shift + 26) % 26;
  plain.append((char) ('A' + position));
}
System.out.println(plain);
```

## Worth knowing

The input has two lines, and the message contains spaces, so read both with `nextLine` rather than `next`. A `StringBuilder` collects the output without creating a new string for every letter.

One pass over the message gives **O(n)** time.
