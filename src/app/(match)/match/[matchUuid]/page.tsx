import React from 'react';
import { getGameMatchByUuid, getLadderLeaderboardByCompetition, getPublicGameMatchFile } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { notFound } from 'next/navigation';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { DEFAULT_COMPETITION_SLUG, DEFAULT_LADDER_SLUG } from '@/utils/competition';

import './page.css';
import './components/sidepanel/sidepanel.css';
import ValidationDownloadPage from './validation-download';
import { getMatchPage } from './gamepages/registry';
import { MatchPageNav } from '../../MatchPageNav';

type MatchPageProps = {
  params: Promise<{
    matchUuid: string;
  }>;
};

const RANKED_LADDER = DEFAULT_LADDER_SLUG;

export default async function MatchPage({ params }: MatchPageProps) {
  const { matchUuid } = await params;

  // fetching match data
  let pgnDownloadUrl: string;
  try {
    pgnDownloadUrl = (await getPublicGameMatchFile(matchUuid, "game_log")).downloadLink?.uri ?? "";
    if (!pgnDownloadUrl) {
      throw new Error("Missing PGN download URL in API response.");
    }
  } catch (err: unknown) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }

    if (err instanceof Error) {
      throw new Error(`Failed to fetch PGN download URL: ${err.message}`);
    } else {
      throw new Error(`Unknown error while fetching PGN download URL: ${err}`);
    }
  }

  let gamePGN: Record<string, unknown>;
  try {
    const pgnResponse = await fetch(pgnDownloadUrl);
    if (!pgnResponse.ok) {
      throw new Error(`PGN download failed with status ${pgnResponse.status}.`);
    }

    // this could be either an actual game PGN, or validation logs
    // if validation logs we'll just use a separate page that has only a download button
    // TODO - implement some sort of auth for validation logs so not just anyone can view them
    // since they could leak sensitive info about the bot
    const resJson = await pgnResponse.json();
    if (resJson?.type === "validation") {
      return <ValidationDownloadPage data={resJson} />
    } else {
      gamePGN = resJson;
    }
    
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to download PGN payload: ${err.message}`);
    } else {
      throw new Error(`Unknown error while downloading PGN payload: ${err}`);
    }
  }

  let matchMetadata: GameMatchDto;
  try {
    matchMetadata = await getGameMatchByUuid(matchUuid);
  } catch (err: unknown) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }

    if (err instanceof Error) {
      throw new Error(`Failed to fetch match metadata: ${err.message}`);
    } else {
      throw new Error(`Unknown error while fetching match metadata: ${err}`);
    }
  }

  const competitionSlug =
    matchMetadata.competitionSlug || DEFAULT_COMPETITION_SLUG;

  // wanna get team elos/ranks but we have to fetch the entire leaderboard for that... bruh
  let leaderboardData: LeaderboardDto[];
  try {
    leaderboardData = await getLadderLeaderboardByCompetition(competitionSlug, RANKED_LADDER);
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to fetch ladder leaderboard: ${err.message}`);
    } else {
      throw new Error(`Unknown error while fetching ladder leaderboard: ${err}`);
    }
  }

  const teamAStats = leaderboardData.find(team => team.teamUuid === matchMetadata.teamAUuid);
  const teamBStats = leaderboardData.find(team => team.teamUuid === matchMetadata.teamBUuid);

  const MatchPageComponent = getMatchPage(matchMetadata.competitionSlug);
  if (!MatchPageComponent) {
    console.error(`No registered match page for competition slug: ${matchMetadata.competitionSlug}!!!`);
    notFound();
  }

  return (
    <main className="flex flex-col flex-grow lg:h-screen lg:overflow-hidden">
      <div className="hidden lg:block">
        <MatchPageNav
        competitionSlug={matchMetadata.competitionSlug}
        teamAUuid={matchMetadata.teamAUuid}
        teamBUuid={matchMetadata.teamBUuid} />
      </div>

      <div className="flex-grow min-h-0 flex-1">
        <MatchPageComponent
        gamePGN={gamePGN}
        matchMetadata={matchMetadata}
        pgnDownloadUrl={pgnDownloadUrl}
        teamAStats={teamAStats}
        teamBStats={teamBStats} />
      </div>
    </main>
  );
}
