# Combining conditions

A reading is abnormal if it is too low **or** too high, so join the two checks with `||`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int alarms = 0;
for (int i = 0; i < n; i++) {
  int bpm = in.nextInt();
  if (bpm < 60 || bpm > 100) {
    alarms++;
  }
}
System.out.println(alarms);
```

Because the range is inclusive, 60 and 100 must **not** trigger the alarm, which is why the checks use `<` and `>`. **O(n)** time, **O(1)** extra space.
