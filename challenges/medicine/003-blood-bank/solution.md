# Indexes instead of names

Keep the stock in an array of 8, and refer to each type by its position in the list `O- O+ A- A+ B- B+ AB- AB+`. A small method turns a name into its index, and another decides compatibility. The preference order is then just an array of indexes: `7, 6, 5, 4, 3, 2, 1, 0`, with the patient's own type tried first.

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
  int n = in.nextInt();
  int served = 0;
  for (int r = 0; r < n; r++) {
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
    served++;
  }
  System.out.println(served + " " + stock[0]);
}
```

Checking the total **before** taking anything is what makes "no stock is used" true for patients who cannot be served. Without it, a half-filled request would waste units. **O(n)** time, with 8 types per request.
