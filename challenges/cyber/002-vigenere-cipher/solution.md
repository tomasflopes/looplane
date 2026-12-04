# A second index for the key

Walk through the message with one index and through the keyword with another. The key index only moves forward on letters, so spaces leave it where it is. `k % key.length()` wraps it back to the start of the keyword.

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

A common mistake is to use the message index for the key too. Then every space would skip a key letter and the rest of the message would come out as nonsense. Adding 26 before `%` keeps the result positive. **O(n)** time.
