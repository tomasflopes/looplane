import type { DeterministicRng } from "@/lib/rng";

const TEAMS =
  "Aveiro Braga Coimbra Evora Faro Funchal Guarda Leiria Lisboa Porto Setubal Viseu Beja Chaves Covilha Elvas Lagos Mafra Sintra Tavira".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  const matches = Array.from({ length: rng.nextInt(300, 450) }, () => {
    const home = rng.pick(TEAMS);
    let away = rng.pick(TEAMS);
    while (away === home) away = rng.pick(TEAMS);
    return `${home} ${rng.pick([0, 0, 1, 1, 1, 2, 2, 3, 4])}-${rng.pick([0, 0, 1, 1, 2, 2, 3])} ${away}`;
  });
  return {
    value: matches,
    display: `${matches.length}\n${matches.join("\n")}`,
  };
}
