# Plate Check II

The car park camera from Plate Check is back, and this time you know more about how [Portuguese plates](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Portugal) are handed out. A plate can have a perfectly good shape and still be one that the registration office (the [IMT](https://www.imt-ip.pt/)) would never issue. Those are misreads too.

Every plate is still **three pairs** of characters with a hyphen between each pair. Every pair is either two capital letters or two digits, never a mix, and only four layouts exist:

| Layout     | In use       | Example    |
| ---------- | ------------ | ---------- |
| `AA-00-00` | 1937 to 1992 | `XZ-34-91` |
| `00-00-AA` | 1992 to 2005 | `07-88-LM` |
| `00-AA-00` | 2005 to 2020 | `12-BD-45` |
| `AA-00-AA` | since 2020   | `AB-12-CD` |

Here `A` means a capital letter from A to Z and `0` means a digit from 0 to 9. Anything with the wrong length, missing hyphens, lowercase letters, a pair that mixes a letter and a digit, or a layout that isn't in the table is a misread, just like before.

On top of that, two real rules apply:

**1. The three older layouts never use K, W or Y.** Those letters only arrived with the `AA-00-AA` layout in 2020. So `KW-12-34` and `12-34-WX` are misreads, but `KY-90-WA` is fine.

**2. On `AA-00-AA` plates, the two letter pairs can't both end in a [vowel](https://en.wikipedia.org/wiki/Vowel).** The vowels are `A`, `E`, `I`, `O` and `U`. This stops the letters from spelling words: `PA-12-TO` would read "PATO", so it is never issued. Only the **second** letter of each pair counts, so `AP-12-OT` is fine.

There is one exception to rule 2: if either letter pair is the **same vowel twice** (`AA`, `EE`, `II`, `OO` or `UU`), the plate is allowed even when both pairs end in a vowel. So `AA-56-TO` and `PE-78-OO` are fine.

## Input

The first line says how many plates there are. Each line after that is one plate, as the camera read it.

## Output

The number of plates that are not valid.

## Example 1

```text
8
AB-12-CD
PA-12-TO
BO-34-LA
AA-56-TO
PE-78-OO
KW-12-34
12-34-WX
KY-90-WA
```

- `AB-12-CD` ends its pairs in `B` and `D`, so it is fine.
- `PA-12-TO` and `BO-34-LA` both end their two letter pairs in a vowel. Misreads.
- `AA-56-TO` and `PE-78-OO` also end both pairs in a vowel, but `AA` and `OO` are the same vowel twice, so they are allowed.
- `KW-12-34` and `12-34-WX` use an older layout with K or W. Misreads.
- `KY-90-WA` uses K, Y and W, which is fine on the new layout. Its pairs end in `Y` and `A`, and `Y` is not a vowel.

The answer is `4`.

## Example 2

```text
7
ab-12-cd
AB-CD-12
12-AK-34
45-67-XZ
EI-90-UA
IU-22-EE
MO-05-RE
```

`ab-12-cd` has lowercase letters and `AB-CD-12` is not a layout. `12-AK-34` uses K on an older layout. `EI-90-UA` and `MO-05-RE` end both pairs in a vowel with no doubled vowel. `IU-22-EE` also ends both pairs in a vowel, but `EE` makes it allowed. `45-67-XZ` is fine. The answer is `5`.
