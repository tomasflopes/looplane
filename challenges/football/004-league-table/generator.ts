import type { DeterministicRng } from "@/lib/rng";

const NAMES =
  "Arenal Boavista Castro Dunas Estrela Falcao Gaivota Horta Ilheu Junco Lagoa Marinha Nogueira Oliveira Pinhal Quinta Ribeira Serra Torre Ulmeiro Vale Zimbro".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(12, 18);
  const pool = [...NAMES];
  const teams: string[] = [];
  while (teams.length < count)
    teams.push(pool.splice(rng.nextInt(0, pool.length - 1), 1)[0]);
  const matches: string[] = [];
  for (let round = 0; round < 2; round++)
    for (let i = 0; i < count; i++)
      for (let j = 0; j < count; j++) {
        if (i === j || rng.boolean(0.15)) continue;
        matches.push(
          `${teams[i]} ${rng.nextInt(0, 3)}-${rng.nextInt(0, 3)} ${teams[j]}`,
        );
      }
  for (let i = matches.length - 1; i > 0; i--) {
    const j = rng.nextInt(0, i);
    [matches[i], matches[j]] = [matches[j], matches[i]];
  }
  return {
    value: { teams, matches },
    display: `${count}\n${teams.join(" ")}\n${matches.length}\n${matches.join("\n")}`,
  };
}
