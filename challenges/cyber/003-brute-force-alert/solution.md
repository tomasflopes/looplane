# One counter per user

You need a separate failure streak for every user, so keep them in a `Map` from username to the current streak. A `Set` collects the flagged users, which makes counting each one only once automatic.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
Map<String, Integer> streak = new HashMap<>();
Set<String> flagged = new HashSet<>();
for (int i = 0; i < n; i++) {
  String user = in.next();
  String result = in.next();
  int current = result.equals("FAIL") ? streak.getOrDefault(user, 0) + 1 : 0;
  streak.put(user, current);
  if (current >= 3) {
    flagged.add(user);
  }
}
System.out.println(flagged.size());
```

A single shared counter would be wrong here, because another user's line in between would reset or inflate it. Each line is handled in **O(1)** on average, so the whole log takes **O(n)**.
