import type { DeterministicRng } from "@/lib/rng";

const WORDS =
  "ALPHA BRAVO CIPHER DELTA ECHO FIREWALL GATEWAY HASH INBOX KEY LOGIN MODEM NETWORK ORBIT PACKET QUERY ROUTER SERVER TOKEN UPLOAD VECTOR WIRELESS BYTE CLOUD DATA EMAIL FILE GRID HOST LINK NODE PORT SIGNAL TRACE USER VAULT ZONE AGENT BACKUP CODE".split(
    " ",
  );

export function generate(rng: DeterministicRng) {
  const shift = rng.nextInt(1, 25);
  const plain = Array.from({ length: rng.nextInt(250, 350) }, () =>
    rng.pick(WORDS),
  ).join(" ");
  const cipher = plain.replace(/[A-Z]/g, (letter) =>
    String.fromCharCode(((letter.charCodeAt(0) - 65 + shift) % 26) + 65),
  );
  return { value: { shift, cipher }, display: `${shift}\n${cipher}` };
}
