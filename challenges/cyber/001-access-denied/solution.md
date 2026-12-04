# Two values, one condition

Read every code and count it when it is `401` **or** `403`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int refused = 0;
for (int i = 0; i < n; i++) {
  int code = in.nextInt();
  if (code == 401 || code == 403) {
    refused++;
  }
}
System.out.println(refused);
```

A common slip is to write `code == 401 || 403`. In Java that does not compile, and in some other languages it is always true. Each side of `||` needs its own full comparison. **O(n)** time, **O(1)** extra space.
