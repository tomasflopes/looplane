import bcrypt from "bcryptjs";

import { database } from "../lib/container";
import { normalizeEmail, passwordProblem } from "../lib/password";

async function main() {
  const themes = [
    {
      slug: "f1",
      name: "F1",
      description: "Race-day data and simple algorithms.",
    },
    {
      slug: "mobility",
      name: "Mobility",
      description: "Everyday transport, numbers and patterns.",
    },
    {
      slug: "cars",
      name: "Cars",
      description: "Speed cameras, road trips and parking garages.",
    },
    {
      slug: "medicine",
      name: "Medicine",
      description: "Patient monitors, blood types, DNA and scans.",
    },
    {
      slug: "cyber",
      name: "Cyber Security",
      description: "Server logs, ciphers, passwords and checksums.",
    },
    {
      slug: "ai",
      name: "AI",
      description: "Model scores, training curves, word counts and filters.",
    },
    {
      slug: "basketball",
      name: "Basketball",
      description: "Shot charts, scoring runs and box scores.",
    },
    {
      slug: "football",
      name: "Football",
      description: "Results, league tables and head-to-head records.",
    },
    {
      slug: "music",
      name: "Music",
      description: "Playlists, audio samples, melodies and piano rolls.",
    },
    {
      slug: "space",
      name: "Space",
      description: "Telescopes, shuttles, meteor showers and star surveys.",
    },
    {
      slug: "gaming",
      name: "Gaming",
      description: "Loot, health bars, leaderboards, inventories and dungeons.",
    },
    {
      slug: "finance",
      name: "Finance",
      description: "Accounts, exchange rates, fees, share prices and payroll.",
    },
    {
      slug: "biology",
      name: "Biology",
      description: "DNA strands, mutations, gene expression and genomes.",
    },
  ];
  for (const theme of themes) await database.themes.upsert(theme);
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD)
    throw new Error(
      "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required for seeding.",
    );
  const problem = passwordProblem(ADMIN_PASSWORD);
  if (problem) throw new Error(`ADMIN_PASSWORD rejected: ${problem}`);
  const adminEmail = normalizeEmail(ADMIN_EMAIL);
  // Keep the stored hash in step with the environment, otherwise changing
  // ADMIN_PASSWORD silently leaves the old one working.
  await database.users.upsertByEmail({
    name: ADMIN_NAME,
    email: adminEmail,
    role: "ADMIN",
    passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12),
  });
  console.log(
    "Seeded themes and admin user. Run pnpm run challenges:sync next.",
  );
}
main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => database.disconnect());
