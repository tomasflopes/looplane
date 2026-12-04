const VALID = ["LDD", "DLD", "DDL", "LDL"];

export function solve(value: unknown) {
  let invalid = 0;
  for (const plate of value as string[]) {
    let ok = plate.length === 8 && plate[2] === "-" && plate[5] === "-";
    let pattern = "";
    for (const start of [0, 3, 6]) {
      const pair = plate.slice(start, start + 2);
      if (/^[A-Z]{2}$/.test(pair)) pattern += "L";
      else if (/^[0-9]{2}$/.test(pair)) pattern += "D";
      else ok = false;
    }
    if (!ok || !VALID.includes(pattern)) invalid++;
  }
  return String(invalid);
}
