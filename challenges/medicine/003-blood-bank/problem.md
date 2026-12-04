# Blood Bank

A hospital blood bank has a stock of units for each of the eight blood types. Patients' requests arrive one after another, each for some number of units of blood that suits their own type.

A donor type is **compatible** with a patient when **both** rules hold:

1. **Group.** `O` can go to any group. `A` goes to `A` and `AB`. `B` goes to `B` and `AB`. `AB` only goes to `AB`.
2. **Rh factor.** `-` can go to anyone. `+` only goes to a `+` patient.

Each request is handled like this:

- If the total compatible stock is **less** than the units requested, the patient is **not served**, and no stock is used.
- Otherwise the request is filled in full. Units come from the patient's **own type** first. If that is not enough, they come from the other compatible types in this order: `AB+`, `AB-`, `B+`, `B-`, `A+`, `A-`, `O+`, `O-`. This keeps `O-`, which anyone can receive, for last.

How many patients were served, and how many `O-` units are left at the end? Submit both numbers on one line, separated by one space.

Your input starts with the stock of each type, in the order `O- O+ A- A+ B- B+ AB- AB+`. Then comes the number of requests, and one request per line: the patient's type and the units needed.

Example input:

```text
3 4 2 5 1 1 0 2
4
A+ 6
B- 3
AB+ 10
O- 2
```

- `A+ 6`: the compatible stock is 3 + 4 + 2 + 5 = 14. Take all 5 `A+`, then 1 more. Going down the order, the first compatible type with stock is `A-`. Served.
- `B- 3`: the compatible stock is `B-` and `O-`, 1 + 3 = 4. Take the 1 `B-`, then 2 `O-`, leaving 1 `O-`. Served.
- `AB+ 10`: only 9 units are left in the whole bank. Not served.
- `O- 2`: only 1 `O-` is left. Not served.

The answer is `2 1`.
