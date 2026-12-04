import type { DeterministicRng } from "@/lib/rng";

const USERS =
  "ana bruno carla diogo eva filipe gabriela hugo ines joao katia luis marta nuno olga pedro quim rita sara tiago ursula vasco wanda xavier yara".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  // Most users mistype now and then; a few are being attacked.
  const failRate = new Map(
    USERS.map((user) => [user, rng.boolean(0.2) ? 0.6 : 0.12]),
  );
  const lines = Array.from({ length: rng.nextInt(500, 800) }, () => {
    const user = rng.pick(USERS);
    return `${user} ${rng.boolean(failRate.get(user)) ? "FAIL" : "OK"}`;
  });
  return { value: lines, display: `${lines.length}\n${lines.join("\n")}` };
}
