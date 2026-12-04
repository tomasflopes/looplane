# Flip the score when you play away

Split each result into the letter and the two numbers. At home your goals are the first number. Away they are the second. Once you know which is which, both totals are simple sums.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int difference = 0, awayGoals = 0;
for (int i = 0; i < n; i++) {
  String match = in.next();
  boolean atHome = match.charAt(0) == 'H';
  String[] score = match.substring(1).split("-");
  int home = Integer.parseInt(score[0]);
  int away = Integer.parseInt(score[1]);
  int scored = atHome ? home : away;
  int conceded = atHome ? away : home;
  difference += scored - conceded;
  if (!atHome) awayGoals += scored;
}
System.out.println(difference + " " + awayGoals);
```

The trap is `A2-0`: it looks like a win, but your club was the away team and lost 0–2. **O(n)** time.
