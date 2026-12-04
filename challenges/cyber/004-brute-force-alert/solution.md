# One user at a time

User IDs are small whole numbers, so you can deal with the users one by one. For each user, collect their failure times in order (the log is already sorted by time). Then slide a window of `K` failures along them: failures `i - K + 1` to `i` raise the alarm if the last is less than `W` seconds after the first.

```java
static int seconds(String time) {
  String[] p = time.split(":");
  return Integer.parseInt(p[0]) * 3600 + Integer.parseInt(p[1]) * 60
      + Integer.parseInt(p[2]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int k = in.nextInt(), w = in.nextInt();
  int n = in.nextInt();
  int[] time = new int[n], user = new int[n];
  boolean[] fail = new boolean[n];
  int maxUser = 0;
  for (int i = 0; i < n; i++) {
    time[i] = seconds(in.next());
    user[i] = in.nextInt();
    fail[i] = in.next().equals("FAIL");
    maxUser = Math.max(maxUser, user[i]);
  }

  int flagged = 0, first = Integer.MAX_VALUE;
  int[] fails = new int[n];
  for (int u = 1; u <= maxUser; u++) {
    int count = 0;
    for (int i = 0; i < n; i++) if (user[i] == u && fail[i]) fails[count++] = time[i];
    for (int i = k - 1; i < count; i++) {
      if (fails[i] - fails[i - k + 1] < w) {
        flagged++;
        first = Math.min(first, fails[i]);
        break;
      }
    }
  }

  if (flagged == 0) {
    System.out.println("0 --:--:--");
  } else {
    System.out.printf("%d %02d:%02d:%02d%n", flagged, first / 3600, first / 60 % 60, first % 60);
  }
}
```

The `break` stops at a user's **first** alarm, which is both why they are counted once and why that time is the right one to compare for the earliest alarm. Going through the log once per user costs **O(users × n)**, which is fine for a few dozen users.
