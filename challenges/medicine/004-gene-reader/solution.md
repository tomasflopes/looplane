# 64 counters without a map

There are only 4 × 4 × 4 = 64 possible codons, so an array of 64 counters is enough. To turn a codon into a position from 0 to 63, treat it as a number in **base 4**, with `A`=0, `C`=1, `G`=2 and `T`=3. Because `A < C < G < T`, the codon positions are in alphabetical order too, so scanning the array from 0 handles the tie-break for free.

```java
static String BASES = "ACGT";

static int index(String codon) {
  int n = 0;
  for (char base : codon.toCharArray()) n = n * 4 + BASES.indexOf(base);
  return n;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String dna = in.next();
  int[] counts = new int[64];
  int length = 0;
  for (int i = dna.indexOf("ATG"); i + 3 <= dna.length(); i += 3) {
    String codon = dna.substring(i, i + 3);
    counts[index(codon)]++;
    length++;
    if (codon.equals("TAA") || codon.equals("TAG") || codon.equals("TGA")) break;
  }

  int best = 0;
  for (int c = 1; c < 64; c++) if (counts[c] > counts[best]) best = c;
  String codon = "" + BASES.charAt(best / 16) + BASES.charAt(best / 4 % 4)
      + BASES.charAt(best % 4);
  System.out.println(length + " " + codon);
}
```

Turning the winning index back into letters reverses the base-4 conversion: the first letter is `best / 16`, the second `best / 4 % 4` and the last `best % 4`. **O(n)** time.
