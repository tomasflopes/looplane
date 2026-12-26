import { validateDefinitions } from "../lib/challenges/authoring";
import { loadChallenges } from "../lib/challenges/loader";
import { syncChallenge } from "../lib/challenges/sync";
import { database } from "../lib/container";

async function main() {
  const command = process.argv[2];
  const definitions = await loadChallenges(true);

  const problems = validateDefinitions(definitions);
  if (problems.length) {
    for (const problem of problems) console.error(`  - ${problem}`);
    throw new Error(
      `${problems.length} challenge definition problem(s) found. Fix them before syncing.`,
    );
  }

  if (command === "validate") {
    console.log(`Validated ${definitions.length} challenge definitions.`);
    return;
  }
  if (command !== "sync") throw new Error("Use validate or sync");

  for (const definition of definitions)
    await syncChallenge(database, definition);
  console.log(`Synchronized ${definitions.length} challenge definitions.`);
}
main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(() => database.disconnect());
