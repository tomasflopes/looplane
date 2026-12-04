import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const WORDS =
  "ALPHA BRAVO CIPHER DELTA ECHO FIREWALL GATEWAY HASH INBOX KEY LOGIN MODEM NETWORK ORBIT PACKET QUERY ROUTER SERVER TOKEN UPLOAD VECTOR WIRELESS BYTE CLOUD DATA EMAIL FILE GRID HOST LINK NODE PORT SIGNAL TRACE USER VAULT ZONE AGENT BACKUP CODE".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  const key = characters(rng, rng.nextInt(4, 8));
  const plain = Array.from({ length: rng.nextInt(250, 350) }, () =>
    rng.pick(WORDS),
  ).join(" ");
  let k = 0;
  const cipher = plain.replace(/[A-Z]/g, (letter) => {
    const shift = key.charCodeAt(k++ % key.length) - 65;
    return String.fromCharCode(((letter.charCodeAt(0) - 65 + shift) % 26) + 65);
  });
  return { value: { key, cipher }, display: `${key}\n${cipher}` };
}
