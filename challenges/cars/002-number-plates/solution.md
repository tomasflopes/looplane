# Searching inside a string

Read every plate as a `String` and ask whether it contains the character `7`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int winners = 0;
for (int i = 0; i < n; i++) {
  String plate = in.next();
  if (plate.contains("7")) {
    winners++;
  }
}
System.out.println(winners);
```

`contains` stops at the first match, so a plate with two sevens is only counted once. Without it, loop over `plate.charAt(j)` and `break` as soon as you find a `'7'`. **O(n)** time.
