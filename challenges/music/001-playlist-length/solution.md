# Division and remainder

Add up all the seconds first. Then split the total with integer division `/` and remainder `%`: there are 3600 seconds in an hour and 60 in a minute.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int total = 0;
for (int i = 0; i < n; i++) total += in.nextInt();

int hours = total / 3600;
int minutes = (total % 3600) / 60;
int seconds = total % 60;
System.out.printf("%d:%02d:%02d%n", hours, minutes, seconds);
```

`%02d` prints a number with at least two digits, adding a leading zero when needed, so 6 minutes appears as `06`. **O(n)** time.
