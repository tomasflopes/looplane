# Walking two strings side by side

Both strings have the same length, so one index `i` can walk through both at once. Compare the characters at the same position.

```java
Scanner in = new Scanner(System.in);
String predicted = in.next();
String actual = in.next();
int correct = 0;
for (int i = 0; i < actual.length(); i++) {
  if (predicted.charAt(i) == actual.charAt(i)) {
    correct++;
  }
}
System.out.println(correct);
```

Dividing `correct` by the number of emails would give the filter's **accuracy**, the first number anyone asks about a classifier. **O(n)** time, **O(1)** extra space.
