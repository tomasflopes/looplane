# Walk backwards and swap each letter for its partner

## The idea

You can do both steps at once. Walk through the strand **from the last letter to the first**, and for each letter write down its partner. The partners come out already in reversed order.

The partner of a letter is a small decision: `A` gives `T`, `T` gives `A`, `C` gives `G` and `G` gives `C`. A `switch` expression handles it, and a `StringBuilder` collects the output letters without building a new string each time.

## Tracing the example

For `AACCG`, walking from the end:

| Letter (right to left) | Partner | Result so far |
| ---------------------- | ------- | ------------- |
| G                      | C       | C             |
| C                      | G       | CG            |
| C                      | G       | CGG           |
| A                      | T       | CGGT          |
| A                      | T       | CGGTT         |

The answer is `CGGTT`.

## The code

```java
Scanner in = new Scanner(System.in);
String strand = in.next();
StringBuilder result = new StringBuilder();
for (int i = strand.length() - 1; i >= 0; i--) {
  char partner = switch (strand.charAt(i)) {
    case 'A' -> 'T';
    case 'T' -> 'A';
    case 'C' -> 'G';
    default -> 'C';
  };
  result.append(partner);
}
System.out.println(result);
```

## Worth knowing

Doing the partner step first and the reversing step second gives the same result, but it takes two passes. Walking backwards does both at once.

A `StringBuilder` appends in constant time, so the whole strand takes **O(n)**.
