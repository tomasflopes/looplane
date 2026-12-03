# Replaying the game

Keep both scores, update the right one after each event, and check the gap. `Math.abs` gives the size of the gap whichever team is ahead.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int home = 0, away = 0, biggest = 0;
for (int i = 0; i < n; i++) {
  String team = in.next();
  int points = in.nextInt();
  if (team.equals("H")) {
    home += points;
  } else {
    away += points;
  }
  biggest = Math.max(biggest, Math.abs(home - away));
}
System.out.println(biggest);
```

Checking only the final score would miss leads that were later lost. That is why the check happens after **every** event. **O(n)** time.
