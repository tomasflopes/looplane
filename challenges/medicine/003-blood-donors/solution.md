# Splitting a value into parts

Every blood type ends with its Rh sign, so the group is everything before the last character. Check the two rules separately and combine them with `&&`.

```java
static boolean compatible(String donor, String patient) {
  String donorGroup = donor.substring(0, donor.length() - 1);
  String patientGroup = patient.substring(0, patient.length() - 1);
  boolean groupOk = donorGroup.equals("O")
      || donorGroup.equals(patientGroup)
      || patientGroup.equals("AB");
  boolean rhOk = donor.endsWith("-") || patient.endsWith("+");
  return groupOk && rhOk;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String patient = in.next();
  int n = in.nextInt();
  int count = 0;
  for (int i = 0; i < n; i++) {
    if (compatible(in.next(), patient)) count++;
  }
  System.out.println(count);
}
```

Putting the rules in their own method keeps them easy to read and test. Compare strings with `equals`, never `==`. **O(n)** time.
