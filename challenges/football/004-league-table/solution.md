# Keep a table in arrays, then sort with the four rules

## The idea

You need to look up teams by name often, so give each team a **number**: its position in the list of names. Keep the table in arrays indexed by that number, one for points, one for goals scored and one for goals conceded. `indexOf(teams, name)` finds a team's number by walking through the names. With fewer than 20 teams, that is fast enough.

For each match `Home 2-1 Away`:

1. Look up both team numbers, and cut the score at the hyphen.
2. Add the goals to each team's scored and conceded.
3. A win gives 3 points to the winner. A draw gives 1 point to each team.

Then sort the team numbers with a **comparator**, a function that says which of two teams ranks higher. Apply the rules in order, each one only when the rules before it tie: points, then goal difference, then goals scored, then name. The sorted order is the final table, so walk through it and add up each team's number times its position. Both count from 1, while the arrays start at 0.

## Tracing the example

Example 2 has three teams and four matches. After the matches:

| Team  | Points | Scored | Conceded | Difference |
| ----- | ------ | ------ | -------- | ---------- |
| Gaia  | 5      | 4      | 2        | +2         |
| Faro  | 5      | 3      | 1        | +2         |
| Elvas | 0      | 1      | 5        | -4         |

Gaia and Faro have the same points and the same goal difference, so the third rule decides: Gaia scored 4 against 3. The order is Gaia, Faro, Elvas, which are numbers 1, 2 and 3. The answer is 1 × 1 + 2 × 2 + 3 × 3 = `14`.

## The code

```java
static int indexOf(String[] teams, String name) {
  for (int i = 0; i < teams.length; i++) if (teams[i].equals(name)) return i;
  return -1;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String[] teams = in.nextLine().split(" ");
  int T = teams.length;
  int[] points = new int[T], scored = new int[T], conceded = new int[T];

  while (in.hasNext()) {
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
  int total = 0;
  for (int i = 0; i < T; i++) total += (order[i] + 1) * (i + 1);
  System.out.println(total);
}
```

Splitting the first line gives the names, and the number of names is the number of teams. `hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

`order` is an `Integer[]` and not an `int[]`, because `Arrays.sort` accepts a comparator only for objects. In the comparator, returning `points[y] - points[x]` puts the team with more points first.

Looking up names costs **O(M × T)** over all `M` matches, and the sort costs **O(T log T)**.
