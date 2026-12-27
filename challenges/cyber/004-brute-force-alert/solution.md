# Check one user at a time

## The idea

The log mixes all users, but the rule only looks at one user's own failures. So separate them: for each user ID, build the list of that user's failure times, in order. The log is already in time order, so the list is too. Successful logins are ignored by leaving them out.

Then use a sliding window of size `K` over that list. The `K` failures ending at position `i` are the failures `i - K + 1` to `i`. If the last of them is less than `W` seconds after the first (`fails[i] - fails[i - K + 1] < W`), the user is flagged, and the alarm goes off at time `fails[i]`.

Stop looking at a user after the first alarm with `break`. That counts each user once, and it gives the earliest alarm for that user. The first alarm of the day is the smallest of those.

The times are already in seconds since midnight, so the answer is just the count times the first alarm.

## Tracing the example

Example 1 has `K = 3` and `W = 60`.

- User 4 fails at 10:00:00, 10:00:30 and 10:00:55. For the third failure the first of the window is 10:00:00, and 55 < 60, so the user is flagged at 10:00:55. The success at 10:00:40 is not in the list at all.
- User 7 fails at 10:00:20, 10:01:10 and 10:02:00. The window is 100 seconds wide, which is not less than 60. No alarm.

One user is flagged and the first alarm is 10:00:55, which is second 36055. The answer is `36055`.

Example 3 shows the strict comparison. Two failures exactly 10 seconds apart with `W = 10` give `10 < 10`, which is false, so nobody is flagged and the answer is `0`.

## The code

```java
static int seconds(String time) {
  String[] p = time.split(":");
  return Integer.parseInt(p[0]) * 3600 + Integer.parseInt(p[1]) * 60
      + Integer.parseInt(p[2]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int k = in.nextInt(), w = in.nextInt();
  String[] words = in.tokens().toArray(String[]::new);
  int n = words.length / 3;       // three words on every line
  int[] time = new int[n], user = new int[n];
  boolean[] fail = new boolean[n];
  int maxUser = 0;
  for (int i = 0; i < n; i++) {
    time[i] = seconds(words[3 * i]);
    user[i] = Integer.parseInt(words[3 * i + 1]);
    fail[i] = words[3 * i + 2].equals("FAIL");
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

  System.out.println(flagged == 0 ? 0 : flagged * first);
}
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

Going through the whole log once for every user costs **O(users × n)**, which is fine because user IDs are small numbers. `first` starts at the biggest `int`, so any real alarm time is smaller.
