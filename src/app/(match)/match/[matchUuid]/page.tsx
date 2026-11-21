import React from 'react';
import { getGameMatchByUuid, getLadderLeaderboardByCompetition, getMyCompetitionTeam, getPublicGameMatchFile, getTeamGameMatchFile } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { notFound } from 'next/navigation';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { DEFAULT_COMPETITION_SLUG, DEFAULT_LADDER_SLUG } from '@/utils/competition';

import MatchPageNav from './MatchPageNav';
import { ValidationDownloadPage } from './ValidationDownload';
import { getMatchPage } from './gamepages/registry';
import { NoRendererPage } from './NoRendererPage';


type MatchPageProps = {
  params: Promise<{
    matchUuid: string;
  }>;
  searchParams: Promise<{
    validation?: string;
  }>;
};

const RANKED_LADDER = DEFAULT_LADDER_SLUG;

export default async function MatchPage({ params, searchParams }: MatchPageProps) {
  const { matchUuid } = await params;
  const isValidationMatch = (await searchParams).validation === "true";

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

  let myTeamUuid: string | undefined;
  if (isValidationMatch) {
    const myTeam = await getMyCompetitionTeam(
      matchMetadata.competitionSlug,
    ).catch(() => null);
    myTeamUuid = myTeam?.uuid;
    if (!myTeamUuid) {
      notFound();
    }
  }

  // fetching match data
  let pgnDownloadUrl: string;
  try {
    const matchFile = myTeamUuid
      ? await getTeamGameMatchFile(matchUuid, "stdout", myTeamUuid)
      : await getPublicGameMatchFile(matchUuid, "game_log");
    pgnDownloadUrl = matchFile.downloadLink?.uri ?? "";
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

    // validation matches have plain-text logs instead of a game PGN,
    // so we show a separate page that only has the logs + a download button
    if (isValidationMatch) {
      return <ValidationDownloadPage match={matchMetadata} logs={await pgnResponse.text()} />;
    }
    gamePGN = await pgnResponse.json();

  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to download PGN payload: ${err.message}`);
    } else {
      throw new Error(`Unknown error while downloading PGN payload: ${err}`);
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

  return (
    <main className="flex flex-col flex-grow lg:h-screen lg:overflow-hidden font-mono">
      <div className="hidden lg:block">
        <MatchPageNav
        competitionSlug={matchMetadata.competitionSlug}
        teamAUuid={matchMetadata.teamAUuid}
        teamBUuid={matchMetadata.teamBUuid} />
      </div>

      <div className="flex-grow min-h-0 flex-1">
        {React.createElement(
          getMatchPage(matchMetadata.competitionSlug) ?? NoRendererPage,
          {
            gamePGN,
            matchMetadata,
            pgnDownloadUrl,
            teamAStats,
            teamBStats,
          },
        )}
      </div>
    </main>
  );
}
