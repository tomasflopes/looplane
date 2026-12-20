const OLD_LAYOUTS = ["LDD", "DDL", "DLD"];
const VOWELS = "AEIOU";

const isVowel = (c: string) => VOWELS.includes(c);
const doubledVowel = (pair: string) => isVowel(pair[0]) && pair[0] === pair[1];

function valid(plate: string) {
  if (plate.length !== 8 || plate[2] !== "-" || plate[5] !== "-") return false;
  const pairs = [plate.slice(0, 2), plate.slice(3, 5), plate.slice(6, 8)];
  let layout = "";
  for (const pair of pairs) {
    if (/^[A-Z]{2}$/.test(pair)) layout += "L";
    else if (/^[0-9]{2}$/.test(pair)) layout += "D";
    else return false;
  }
  if (OLD_LAYOUTS.includes(layout)) return !/[KWY]/.test(plate);
  if (layout !== "LDL") return false;
  const [first, , second] = pairs;
  if (doubledVowel(first) || doubledVowel(second)) return true;
  return !(isVowel(first[1]) && isVowel(second[1]));
}

export function solve(value: unknown) {
  const plates = (value as string[]).slice(1);
  return String(plates.filter((plate) => !valid(plate)).length);
}
