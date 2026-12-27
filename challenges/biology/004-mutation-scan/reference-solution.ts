export function solve(value: unknown) {
  const [reference, sample] = value as string[];
  const transition: Record<string, string> = { A: "G", G: "A", C: "T", T: "C" };
  let mutations = 0;
  let transitions = 0;
  let run = 0;
  let longest = 0;
  for (let i = 0; i < reference.length; i++) {
    if (reference[i] === sample[i]) {
      run++;
      longest = Math.max(longest, run);
    } else {
      mutations++;
      if (transition[reference[i]] === sample[i]) transitions++;
      run = 0;
    }
  }
  return String(mutations * transitions * longest);
}
