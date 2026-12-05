# Walk through two strings side by side

## The idea

The two lines have the same length, so one index `i` can walk along both of them at once. At each position, compare the filter's letter with the correct one using `charAt(i)`. When they are equal, add 1 to a counter.

## Tracing the example

For the example:

```text
SHHSH
SHSSH
```

| Position | Filter | Correct | Match? |
| -------- | ------ | ------- | ------ |
| 1        | S      | S       | yes    |
| 2        | H      | H       | yes    |
| 3        | H      | S       | no     |
| 4        | S      | S       | yes    |
| 5        | H      | H       | yes    |

Four matches, so the answer is `4`.

## The code

```java
Scanner in = new Scanner(System.in);
String predicted = in.next();
String actual = in.next();
int correct = 0;
for (int i = 0; i < actual.length(); i++) {
  if (predicted.charAt(i) == actual.charAt(i)) {
    correct++;
  }
}
System.out.println(correct);
```

## Worth knowing

Divide `correct` by the number of emails and you get the filter's **accuracy**, the first number anyone asks about a classifier.

One pass over the letters means **O(n)** time and no extra storage.
