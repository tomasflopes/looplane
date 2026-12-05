const partner: Record<string, string> = { A: "T", T: "A", C: "G", G: "C" };

export function solve(value: unknown) {
  const strand = (value as string[])[0];
  let result = "";
  for (let i = strand.length - 1; i >= 0; i--) result += partner[strand[i]];
  return result;
}
