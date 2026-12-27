# Eight types, an array and a preference order

## The idea

There are only eight blood types, so keep the stock in an array of 8 and refer to each type by its position in the list `O-  O+  A-  A+  B-  B+  AB-  AB+`. A small function `index` turns a name into its position.

Two more pieces are needed.

**Compatibility.** The function `compatible(donor, patient)` checks the two rules. Strip the `+` or `-` to get the group. The group rule holds when the donor is `O`, or the groups are equal, or the patient is `AB`. The Rh rule holds when the donor is `-` or the patient is `+`. Both must hold.

**The order of use.** For a request, the types are tried in this order: the patient's own type first, then `AB+, AB-, B+, B-, A+, A-, O+, O-`, skipping the patient's own type the second time. In an array that is simply the indexes 7 down to 0, with the patient's own index put in front. Building it is a small loop.

The request is handled in two passes over that order:

1. Add up the stock of every compatible type. If the total is less than what was asked, skip the patient. Nothing is taken.
2. Otherwise go through the order again. For each compatible type, take `min(needed, stock)` bags and reduce `needed`.

Because the check comes first, a patient who can't be served never takes any bags.

## Tracing the example

Take example 2. The stock is `O- = 5` and `AB+ = 3`, with the others at 0.

| Request | Compatible stock                      | Bags taken                 | Stock after |
| ------- | ------------------------------------- | -------------------------- | ----------- |
| `AB+ 4` | 5 + 3 = 8                             | 3 from AB+, then 1 from O- | O- 4, AB+ 0 |
| `O+ 3`  | only O+ and O-: 0 + 4 = 4             | 3 from O-                  | O- 1        |
| `A- 3`  | only A- and O-: 0 + 1 = 1, not enough | none                       | O- 1        |

Requests 1 and 2 were served. The answer is 1 + 2 = `3`.

## The code

```java
static String[] TYPES = {"O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"};

static int index(String type) {
  for (int i = 0; i < 8; i++) if (TYPES[i].equals(type)) return i;
  return -1;
}

static boolean compatible(String donor, String patient) {
  String d = donor.substring(0, donor.length() - 1);
  String p = patient.substring(0, patient.length() - 1);
  boolean groupOk = d.equals("O") || d.equals(p) || p.equals("AB");
  return groupOk && (donor.endsWith("-") || patient.endsWith("+"));
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int[] stock = new int[8];
  for (int i = 0; i < 8; i++) stock[i] = in.nextInt();
  int number = 0, total = 0;
  while (in.hasNext()) {
    number++;
    String type = in.next();
    int needed = in.nextInt();
    int self = index(type);

    int[] order = new int[8];
    order[0] = self;
    int k = 1;
    for (int t = 7; t >= 0; t--) if (t != self) order[k++] = t;

    int available = 0;
    for (int t : order) if (compatible(TYPES[t], type)) available += stock[t];
    if (available < needed) continue;

    for (int t : order) {
      if (!compatible(TYPES[t], type)) continue;
      int take = Math.min(needed, stock[t]);
      stock[t] -= take;
      needed -= take;
    }
    total += number;
  }
  System.out.println(total);
}
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

`O-` is last in the order because anyone can receive it. Using it only when nothing else is left keeps it for the patients who can't take anything else.

Each request looks at 8 types a fixed number of times, so the total work is **O(n)**.
