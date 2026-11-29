// TEMPORARY: shows the class score a team's current position qualifies for,
// only for the cs6601_fa2026 competition. Delete this file and its usage in
// TeamTitleLine.tsx when no longer needed.
import { InfoIcon } from "lucide-react";
import type { LeaderboardDto } from "@/api/model";
import { Alert, AlertDescription, AlertTitle, GLICKO_UNRATED } from "@/components";

const CLASS_SCORE_COMPETITION_SLUG = "cs6601_fa2026";
const STRONG_BOT_UUID = "53df4fab-67d2-4ac8-84df-4a6163efec16";
const WEAK_BOT_UUID = "2efc4afa-820d-471e-8b91-26e3d1fc4217";

const MIN_SCORE = 5;
const WEAK_BOT_SCORE = 10;
const STRONG_BOT_SCORE = 15;

/**
 * Score for the team at `teamIdx` in the rank-ordered leaderboard, or null if
 * the team or either benchmark bot isn't on it.
 */
function computeClassScore(leaderboard: LeaderboardDto[], teamUuid: string): number | null {
  const teamIdx = leaderboard.findIndex((t) => t.teamUuid === teamUuid);
  const strongIdx = leaderboard.findIndex((t) => t.teamUuid === STRONG_BOT_UUID);
  const weakIdx = leaderboard.findIndex((t) => t.teamUuid === WEAK_BOT_UUID);
  if (teamIdx === -1 || strongIdx === -1 || weakIdx === -1) return null;

  // index 0 = best. `hi` is the stronger benchmark's position, `lo` the weaker's.
  const hi = Math.min(strongIdx, weakIdx);
  const lo = Math.max(strongIdx, weakIdx);
  const last = leaderboard.length - 1;

  let score: number;
  if (teamIdx <= hi) {
    score = STRONG_BOT_SCORE;
  } else if (teamIdx <= lo) {
    // between the benchmarks: weak = 10 ... strong = 15
    score = WEAK_BOT_SCORE + ((lo - teamIdx) / (lo - hi)) * (STRONG_BOT_SCORE - WEAK_BOT_SCORE);
  } else {
    // below the weak bot: lowest team = 5 ... weak bot = 10
    score = MIN_SCORE + ((last - teamIdx) / (last - lo)) * (WEAK_BOT_SCORE - MIN_SCORE);
  }
  return Math.round(score);
}

type ClassScoreAlertProps = {
  competitionSlug: string;
  teamUuid: string;
  isMyTeam: boolean;
  leaderboard: LeaderboardDto[] | undefined;
};

export function ClassScoreAlert({ competitionSlug, teamUuid, isMyTeam, leaderboard }: ClassScoreAlertProps) {
  if (!isMyTeam || competitionSlug !== CLASS_SCORE_COMPETITION_SLUG || !leaderboard) return null;

  const entry = leaderboard.find((t) => t.teamUuid === teamUuid);
  if (!entry || !entry.rank || entry.glicko === GLICKO_UNRATED) return null;

  const score = computeClassScore(leaderboard, teamUuid);
  if (score === null) return null;

  return (
    <Alert className="mt-4" variant="secondary">
      <InfoIcon />
      <AlertTitle>Projected class score</AlertTitle>
      <AlertDescription>
        Your current position (#{entry.rank}) qualifies for <strong>{score} points</strong>.
      </AlertDescription>
    </Alert>
  );
}
