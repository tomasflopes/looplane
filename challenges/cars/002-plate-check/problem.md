# Plate Check

The camera at a car park entrance [reads number plates](https://en.wikipedia.org/wiki/Automatic_number-plate_recognition), but now and then it misreads one. You want to find out how often that happens.

A [Portuguese number plate](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Portugal) is made of **three pairs** of characters with a hyphen between each pair, like `AB-12-CD`. Every pair is either two capital letters or two digits, never a mix. Only four layouts exist:

| Layout     | Example    |
| ---------- | ---------- |
| `AA-00-00` | `XZ-34-91` |
| `00-AA-00` | `12-BD-45` |
| `00-00-AA` | `07-88-LM` |
| `AA-00-AA` | `AB-12-CD` |

Here `A` means any capital letter from A to Z and `0` means any digit from 0 to 9.

Anything that doesn't match one of these layouts exactly is a misread. That includes a layout that doesn't exist (like `AB-CD-12`), a pair that mixes a letter and a digit (`A1`), lowercase letters, missing hyphens and plates that are too long or too short.

## Input

The first line says how many plates there are. Each line after that is one plate, as the camera read it.

## Output

The number of plates that are not valid.

## Example 1

```text
6
AB-12-34
12-AB-34
AB-CD-12
12-34-56
ab-12-cd
AB-12-CD
```

- `AB-12-34`, `12-AB-34` and `AB-12-CD` match a layout.
- `AB-CD-12` would be letters, letters, digits. That layout doesn't exist.
- `12-34-56` is all digits, which isn't a layout either.
- `ab-12-cd` uses lowercase letters.

The answer is `3`.

## Example 2

```text
7
XZ-34-91
XZ-34-9
X1-34-91
07-88-LM
07-88-lm
0788LM
AB-12-CD
```

`XZ-34-9` is one character short, `X1` mixes a letter and a digit, `07-88-lm` has lowercase letters and `0788LM` is missing its hyphens. The other three are fine. The answer is `4`.
