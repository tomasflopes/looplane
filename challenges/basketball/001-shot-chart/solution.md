# Mixed symbols

The shots are a mix of a letter and digits, so read each one as a `String`. A miss adds nothing, and any other symbol is a number you can convert with `Integer.parseInt`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int points = 0;
for (int i = 0; i < n; i++) {
  String shot = in.next();
  if (!shot.equals("X")) {
    points += Integer.parseInt(shot);
  }
}
System.out.println(points);
```

Reading the shots with `nextInt()` would crash on the first `X`. When input mixes types, read text and convert it yourself. **O(n)** time.
