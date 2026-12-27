# Blood Bank

A hospital [blood bank](https://en.wikipedia.org/wiki/Blood_bank) keeps a stock of blood bags for each of the eight [blood types](https://en.wikipedia.org/wiki/Blood_type). Patients' requests come in one at a time and each one asks for some number of bags. The bank has to decide where those bags come from.

## Who can receive what

A blood type has two parts: a [**group**](https://en.wikipedia.org/wiki/ABO_blood_group_system) (`O`, `A`, `B` or `AB`) and an [**Rh factor**](https://en.wikipedia.org/wiki/Rh_blood_group_system) (`+` or `-`). So `A+` is group A, Rh positive.

Blood from a donor type can be given to a patient only if both parts are compatible:

1. **Group.** `O` can be given to any group. `A` can be given to `A` and `AB`. `B` can be given to `B` and `AB`. `AB` can only be given to `AB`.
2. **Rh factor.** `-` can be given to anyone. `+` can only be given to a `+` patient.

For example, an `A+` patient can receive `A+`, `A-`, `O+` and `O-`. An `O-` patient can only receive `O-`.

## Handling a request

- Add up the stock of every type the patient can receive. If that is **less** than the number of bags asked for, the patient is **not served** and nothing is taken from the stock.
- Otherwise the request is filled in full. Bags come from the patient's **own type** first. If that isn't enough, the rest comes from the other compatible types in this order: `AB+`, `AB-`, `B+`, `B-`, `A+`, `A-`, `O+`, `O-`. Skip any type that the patient can't receive or that has run out. `O-` comes last because anyone can receive it, so the bank saves it for patients who have no other choice.

Which requests are served?

## Input

The first line has the starting stock of each type, in this order: `O- O+ A- A+ B- B+ AB- AB+`. Each line after that is one request: the patient's blood type and the number of bags needed.

## Output

Number the requests 1, 2, 3 and so on, in the order they come in. The answer is the sum of the numbers of the requests that were served.

## Example 1

```text
3 4 2 5 1 1 0 2
A+ 6
B- 3
AB+ 10
O- 2
```

The starting stock is:

| O-  | O+  | A-  | A+  | B-  | B+  | AB- | AB+ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3   | 4   | 2   | 5   | 1   | 1   | 0   | 2   |

- `A+ 6`: an A+ patient can receive A+, A-, O+ and O-, which is 5 + 2 + 4 + 3 = 14 bags. Enough. Take all 5 A+ first. One more is needed. Going down the order (AB+, AB-, B+, B-, A+, A-, …), the first type this patient can receive that still has stock is A-, so take 1 A-. Served.
- `B- 3`: a B- patient can receive B- and O-, which is 1 + 3 = 4. Take the 1 B-, then 2 O-. Served and 1 O- is left.
- `AB+ 10`: AB+ can receive anything, but only 9 bags are left in the whole bank. Not served.
- `O- 2`: only 1 O- is left. Not served.

Requests 1 and 2 were served. The answer is 1 + 2 = `3`.

## Example 2

```text
5 0 0 0 0 0 0 3
AB+ 4
O+ 3
A- 3
```

- `AB+ 4`: take the 3 AB+ first, then 1 more. AB+ can receive every type, but the only one with stock is O-. 4 O- are left.
- `O+ 3`: O+ can receive O+ and O-. There are no O+, so take 3 O-. 1 is left.
- `A- 3`: A- can receive A- and O-, but there's only 1 bag between them. Not served.

Requests 1 and 2 were served. The answer is 1 + 2 = `3`.
