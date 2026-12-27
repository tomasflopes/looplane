const TYPES = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

function compatible(donor: string, patient: string) {
  const d = donor.slice(0, -1);
  const p = patient.slice(0, -1);
  const groupOk = d === "O" || d === p || p === "AB";
  return groupOk && (donor.endsWith("-") || patient.endsWith("+"));
}

export function solve(value: unknown) {
  const { stock: initial, requests } = value as {
    stock: number[];
    requests: string[];
  };
  const stock = [...initial];
  let total = 0;
  for (const [i, request] of requests.entries()) {
    const [type, units] = request.split(" ");
    let needed = Number(units);
    const self = TYPES.indexOf(type);
    const order = [self, ...[7, 6, 5, 4, 3, 2, 1, 0].filter((t) => t !== self)];
    const usable = order.filter((t) => compatible(TYPES[t], type));
    if (usable.reduce((sum, t) => sum + stock[t], 0) < needed) continue;
    for (const t of usable) {
      const take = Math.min(needed, stock[t]);
      stock[t] -= take;
      needed -= take;
    }
    total += i + 1;
  }
  return String(total);
}
