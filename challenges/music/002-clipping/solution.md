# A range that is not symmetric

The 16-bit range has one more negative value than positive values: it goes from −32768 to 32767. So you cannot simply compare the size of the sample with one limit. Check each side separately.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int clipped = 0;
for (int i = 0; i < n; i++) {
  int sample = in.nextInt();
  if (sample > 32767 || sample < -32768) {
    clipped++;
  }
}
System.out.println(clipped);
```

Java has these limits built in as `Short.MAX_VALUE` and `Short.MIN_VALUE`, because a `short` is exactly a 16-bit number. **O(n)** time.
