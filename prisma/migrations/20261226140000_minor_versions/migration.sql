-- A row in "ChallengeVersion" is now a major version. Minor updates change the
-- row in place, so progress stays attached to it.
ALTER TABLE "ChallengeVersion" ADD COLUMN "minor" INTEGER NOT NULL DEFAULT 0;

-- The release of 2026-12-25 only added links to the problem statements but was
-- published as a new version of every challenge. Fold each of those versions
-- into the one before it, together with the progress made on either of them.
-- The next challenge sync then records it as minor version 1.
CREATE TEMP TABLE "_fold" AS
SELECT late."id" AS "lateId", early."id" AS "earlyId"
FROM "ChallengeVersion" late
JOIN "ChallengeVersion" early
  ON early."challengeId" = late."challengeId"
 AND early."version" = late."version" - 1
WHERE late."publishedAt" = '2026-12-25 00:00:00';

-- Attempt numbers continue after the ones made on the earlier version.
UPDATE "Submission" s
SET "challengeVersionId" = f."earlyId",
    "attemptNumber" = s."attemptNumber" + COALESCE((
      SELECT MAX(e."attemptNumber") FROM "Submission" e
      WHERE e."studentId" = s."studentId"
        AND e."challengeVersionId" = f."earlyId"), 0)
FROM "_fold" f
WHERE s."challengeVersionId" = f."lateId";

-- LEAST and GREATEST ignore NULLs, so a solve on either version is kept.
UPDATE "ChallengeProgress" e
SET "attempts" = e."attempts" + l."attempts",
    "firstAttemptAt" = LEAST(e."firstAttemptAt", l."firstAttemptAt"),
    "lastAttemptAt" = GREATEST(e."lastAttemptAt", l."lastAttemptAt"),
    "solvedAt" = LEAST(e."solvedAt", l."solvedAt"),
    "revealedAt" = LEAST(e."revealedAt", l."revealedAt"),
    "updatedAt" = CURRENT_TIMESTAMP
FROM "_fold" f
JOIN "ChallengeProgress" l ON l."challengeVersionId" = f."lateId"
WHERE e."challengeVersionId" = f."earlyId"
  AND e."studentId" = l."studentId";

DELETE FROM "ChallengeProgress" l
USING "_fold" f, "ChallengeProgress" e
WHERE l."challengeVersionId" = f."lateId"
  AND e."challengeVersionId" = f."earlyId"
  AND e."studentId" = l."studentId";

UPDATE "ChallengeProgress" l
SET "challengeVersionId" = f."earlyId"
FROM "_fold" f
WHERE l."challengeVersionId" = f."lateId";

DELETE FROM "ChallengeVersion" v
USING "_fold" f
WHERE v."id" = f."lateId";

DROP TABLE "_fold";

-- A database that never had the earlier version only needs the new number.
UPDATE "ChallengeVersion"
SET "version" = "version" - 1
WHERE "publishedAt" = '2026-12-25 00:00:00' AND "version" > 1;
