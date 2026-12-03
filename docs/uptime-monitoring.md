# Uptime monitoring

Monitor `GET /api/health`. It runs `SELECT 1` against Postgres, is never cached
(`force-dynamic`), and answers:

| State                      | Status                     | Body                       |
| -------------------------- | -------------------------- | -------------------------- |
| App up, database reachable | 200                        | `{"status":"ok"}`          |
| App up, database down      | 503                        | `{"status":"unavailable"}` |
| App down / proxy error     | no answer, 5xx, or timeout | n/a                        |

It exposes nothing sensitive, so it needs no authentication. A monitor that
only checks the status code is enough; adding a keyword check for `"ok"` also
catches a proxy or CDN serving a stray 200 page.

## Recommended: UptimeRobot (free)

Free plan: 50 monitors, 5-minute checks, email alerts. Its published terms
allow business use on the free plan. Check the current limits on their pricing
page when you sign up.

1. Create an account and choose **Add New Monitor**.
2. Monitor type: **HTTP(s)**, or **Keyword** to also match `"status":"ok"`.
3. Name: `Looplane staging` (add a second monitor for production later).
4. URL: `https://<your-domain>/api/health`
5. Interval: 5 minutes. Request timeout: 30 seconds or lower if offered.
6. Alert contacts: add at least two people. Enable email, and the mobile push
   notification from the UptimeRobot app.
7. Save, then check that the monitor shows **Up**.

## Alternative: Better Stack

Free plan: 10 monitors, 3-minute checks. Its free tier is meant for personal
projects, so for a school deployment UptimeRobot is the safer licence fit.

## Test the alert once

Before relying on it, make it fail on purpose:

- Docker: `docker compose stop db`, wait one or two check intervals, confirm
  the alert arrives, then `docker compose start db`.
- Vercel + Supabase: temporarily point the monitor at a wrong path, or pause
  the Supabase project on staging only.

Then confirm the recovery notification arrives.

## Not covered by this monitor

- Backups. A green monitor says nothing about whether backups work.
- Slow pages or broken sign-in. Add a second monitor on `/login` if needed.
- Free-plan Supabase projects pause when idle. A 5-minute ping keeps the
  database active, but do not rely on that for production.
