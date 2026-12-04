# Parallel arrays and a custom sort

Give each team a **number**: its position in the list of names. Then keep the table in arrays indexed by that number, one for points, one for goals scored and one for goals conceded. To find a team's number, look its name up in the list. With fewer than 20 teams, a simple loop is fast enough.

Finally, sort the team numbers with a comparator that applies the four rules in order.

```java
static int indexOf(String[] teams, String name) {
  for (int i = 0; i < teams.length; i++) if (teams[i].equals(name)) return i;
  return -1;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int T = in.nextInt();
  String[] teams = new String[T];
  for (int i = 0; i < T; i++) teams[i] = in.next();
  int[] points = new int[T], scored = new int[T], conceded = new int[T];

  int M = in.nextInt();
  for (int m = 0; m < M; m++) {
    int h = indexOf(teams, in.next());
    String[] score = in.next().split("-");
    int a = indexOf(teams, in.next());
    int hg = Integer.parseInt(score[0]), ag = Integer.parseInt(score[1]);
    scored[h] += hg; conceded[h] += ag;
    scored[a] += ag; conceded[a] += hg;
    if (hg > ag) points[h] += 3;
    else if (hg < ag) points[a] += 3;
    else { points[h]++; points[a]++; }
  }

  Integer[] order = new Integer[T];
  for (int i = 0; i < T; i++) order[i] = i;
  Arrays.sort(order, (x, y) -> {
    if (points[x] != points[y]) return points[y] - points[x];
    int dx = scored[x] - conceded[x], dy = scored[y] - conceded[y];
    if (dx != dy) return dy - dx;
    if (scored[x] != scored[y]) return scored[y] - scored[x];
    return teams[x].compareTo(teams[y]);
  });
  System.out.println(teams[order[0]] + " " + teams[order[T - 1]]);
}
```

`order` is an `Integer[]`, not an `int[]`, because `Arrays.sort` only takes a comparator for objects. **O(M × T)** for the lookups and **O(T log T)** for the sort.
