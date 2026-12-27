# Looplane

Programming challenges for students. Each student gets their own input, solves it in any language on their own machine and submits only the output. The server never runs student code.

Built with Next.js, PostgreSQL and Prisma. The challenges live in this repository under `challenges/`.

## Running locally

You need Node.js LTS, pnpm and PostgreSQL 15+.

```bash
cp .env.example .env   # set DATABASE_URL, DIRECT_URL and replace the secrets
pnpm install --frozen-lockfile
pnpm run db:deploy
pnpm run db:seed
pnpm run challenges:sync
pnpm run dev
```

`db:seed` creates the themes and the admin account. `challenges:sync` loads the challenges into the database.

### With Docker

Fill in `.env` as above, including `POSTGRES_PASSWORD`, then:

```bash
docker compose up --build
```

This starts the app on `http://localhost:3000` with its own database, already migrated and seeded. `docker compose down` stops it. Adding `-v` also deletes the data.

Session cookies need HTTPS in production. To get certificates through the bundled Caddy proxy, set `DOMAIN=challenges.example.com` and `APP_BIND=127.0.0.1` in `.env` and run:

```bash
docker compose --profile tls up -d --build
```

For a plain HTTP demo on a local network, set `COOKIE_SECURE=false`, otherwise nobody can sign in.

## Configuration

| Variable                                      | Notes                                                                 |
| --------------------------------------------- | --------------------------------------------------------------------- |
| `DATABASE_URL`                                | Used by the app                                                       |
| `DIRECT_URL`                                  | Used by migrations. Same as `DATABASE_URL` unless you use a pooler    |
| `SESSION_SECRET`                              | Random, 24+ characters                                                |
| `CHALLENGE_SERVER_SECRET`                     | A different random value, 24+ characters. Student inputs depend on it |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created by `db:seed`. The password needs 10+ characters |
| `COOKIE_SECURE`                               | Optional. Set to `false` only for plain HTTP                          |

Never change `CHALLENGE_SERVER_SECRET` after launch, because every student's input would change.

## Deploying on Vercel + Supabase

1. Create a Supabase project and copy two connection strings from _Connect_. URL-encode any special characters in the password.
   - `DATABASE_URL`: the transaction pooler (port `6543`), with `?pgbouncer=true&connection_limit=1` at the end.
   - `DIRECT_URL`: the session pooler (port `5432`). The `db.<ref>.supabase.co` host won't work on the free plan because it is IPv6-only.
2. Import the repository in Vercel and add the variables above, except `COOKIE_SECURE`, for Production only. Pick the function region closest to the database.
3. Deploy, then sign in at `/login` with the admin account.

Every production deploy runs the migrations, resets the admin password to `ADMIN_PASSWORD` and syncs the challenges. Preview deploys don't touch the database.

## Students and classes

Admins manage students, classes and submissions under `/admin`. Adding a student creates an invite code, which is shown only once. The student enters it at `/login`, chooses a password, and signs in with email and password from then on.

If someone loses their code or password, "New code" on the students page gives them a new one. Deleting a student also deletes their submissions and progress.

To invite a whole class, use a CSV with `name` and `email` columns:

```bash
pnpm run invite -- --csv students.csv
pnpm run invite -- --csv students.csv --expires 2026-12-31T23:59:59Z
pnpm run invite -- --name "Alice Smith" --email alice@example.com
```

The codes are printed as CSV. Only their hashes are stored, so save the output.

Challenges in a theme unlock in order. After 5 wrong attempts a student can reveal the walkthrough, which unlocks the next challenge but doesn't count as a solve.

## Adding a challenge

Create `challenges/<theme>/<sequence>-<slug>/` with these files:

- `challenge.yaml`
- `problem.md`
- `solution.md`
- `generator.ts`
- `reference-solution.ts`

Then check and publish it:

```bash
pnpm run challenges:validate
pnpm run challenges:sync
```

- The folder name has to match `theme` and `sequence` in `challenge.yaml`, and each theme is numbered from 1 with no gaps.
- The input doesn't say how many lines, items, rows or columns it has. Working that out is part of the problem. Separate two sections with a blank line.
- Ask for a single answer. If a problem has several results, combine them into one number, such as their product, or the sum of each element times its position. Make sure a wrong result can't be hidden, for example by multiplying it by 0.
- Generators must use the RNG they are given, not `Math.random()`.
- A published challenge can't be edited without raising `minor` or `version`:
  - Raise `minor` (0 if left out) when the input and the answer stay the same, for example for a clearer statement or a new link. Students keep their progress.
  - Raise `version` and remove `minor` when the input or the answer changes. Everyone gets a new input. Students who solved the previous version see "Solved in an old version", which still counts as solved, and can solve the new one.
- `publishedAt` is in UTC. For a new `version` it can be in the future, and until then students keep the previous version. A `minor` update goes live as soon as it is synced.
- In `problem.md`, link the first mention of each non-trivial concept to a general definition, such as Wikipedia. Never link to a page that names the algorithm students are meant to find.

## Tests

```bash
pnpm test
```

The database tests are skipped unless `TEST_DATABASE_URL` is set. Use a throwaway database:

```bash
createdb challenge_platform_test
export TEST_DATABASE_URL="postgresql://user:postgres@localhost:5432/challenge_platform_test?schema=public"
export DATABASE_URL="$TEST_DATABASE_URL" DIRECT_URL="$TEST_DATABASE_URL"
pnpm run db:deploy
pnpm run db:seed
pnpm run challenges:sync
pnpm test
```

## Code layout

App code uses the interfaces in `lib/ports`, and Prisma is only used in `lib/adapters/prisma`. ESLint enforces this. To use another database, implement `Database` in a new adapter and select it in `lib/container.ts`.
