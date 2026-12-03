-- A student who is stuck can reveal the walkthrough after enough wrong
-- attempts. Revealing ends the challenge without solving it and unlocks the
-- next challenge in the theme.
ALTER TABLE "ChallengeProgress" ADD COLUMN "revealedAt" TIMESTAMP(3);
