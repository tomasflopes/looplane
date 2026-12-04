# Flags for each rule

Go through each password once, character by character, and switch on a flag for each kind of character you find. At the end, the password is strong only if every flag is on and the length is right.

```java
static boolean strong(String p) {
  if (p.length() < 10) return false;
  boolean upper = false, lower = false, digit = false, symbol = false;
  for (char c : p.toCharArray()) {
    if (Character.isUpperCase(c)) upper = true;
    else if (Character.isLowerCase(c)) lower = true;
    else if (Character.isDigit(c)) digit = true;
    else if ("!@#$%&*".indexOf(c) >= 0) symbol = true;
  }
  return upper && lower && digit && symbol;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int n = in.nextInt();
  int count = 0;
  for (int i = 0; i < n; i++) {
    if (strong(in.next())) count++;
  }
  System.out.println(count);
}
```

`"!@#$%&*".indexOf(c) >= 0` is a short way to ask "is `c` one of these characters?". Checking the length first lets short passwords skip the loop. **O(total characters)** time.
