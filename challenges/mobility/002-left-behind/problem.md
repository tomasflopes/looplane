# Left Behind

A bus has room for `C` passengers. It leaves the [depot](https://en.wikipedia.org/wiki/Bus_garage) empty and drives along its route. At every stop, two things happen, always in this order:

1. Some passengers get off. This frees up their seats.
2. The people waiting at the stop get on, one by one, as long as there is room. When the bus is full, everyone still waiting is **left behind** and has to wait for another bus.

The bus company wants to know how many people were left behind over the whole route.

## Input

The first line is `C`, the bus's capacity. The second line says how many stops there are. Each line after that is one stop: how many people are waiting there, then how many passengers get off. Nobody ever gets off who wasn't on the bus.

## Output

The total number of people left behind.

## Example 1

```text
10
4
6 0
7 2
3 5
5 0
```

| Stop | On board when it arrives | Get off | Free seats | Waiting | Board | Left behind | On board when it leaves |
| ---- | ------------------------ | ------- | ---------- | ------- | ----- | ----------- | ----------------------- |
| 1    | 0                        | 0       | 10         | 6       | 6     | 0           | 6                       |
| 2    | 6                        | 2       | 6          | 7       | 6     | 1           | 10                      |
| 3    | 10                       | 5       | 5          | 3       | 3     | 0           | 8                       |
| 4    | 8                        | 0       | 2          | 5       | 2     | 3           | 10                      |

1 + 3 = 4 people were left behind. The answer is `4`.

## Example 2

```text
5
5
3 0
4 1
0 3
6 2
2 4
```

The bus picks up 3 at the first stop. At the second, 1 gets off, leaving 2 on board and 3 free seats, so 3 of the 4 waiting get on and 1 is left behind. At the third stop 3 get off and nobody is waiting. At the fourth, 2 get off and the bus is empty, so 5 of the 6 board and 1 is left behind. At the last stop, 4 get off and both waiting passengers fit. The answer is `2`.
