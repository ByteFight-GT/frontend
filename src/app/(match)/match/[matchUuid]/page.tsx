import React from 'react';
import { getGameMatchByUuid, getLadderLeaderboardByCompetition, getPublicGameMatchFile } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { notFound } from 'next/navigation';
import { MatchPageWrapper } from './components/MatchPageWrapper';
import { GameMatchDto, LeaderboardDto, LeaderboardDtoType } from '@/api/model';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { buildMapInfoFromPGN } from '@/app/util/util';
import { DEFAULT_COMPETITION_SLUG, DEFAULT_LADDER_SLUG } from '@/utils/competition';

import './page.css';
import './components/sidepanel/sidepanel.css';

type MatchPageProps = {
  params: Promise<{
    matchUuid: string;
  }>;
};

/**
 * Storing this here hardcoded for now, since we will likely need a new match page
 * for each competition anyway. Maybe we can setup a thing where the backend includes
 * the competition config when we fetch the game data so we can know what renderer to use
 */
const COMPETITION_SLUG = DEFAULT_COMPETITION_SLUG;
const RANKED_LADDER = DEFAULT_LADDER_SLUG;

const USE_TEST_DATA = false;

export default async function MatchPage({ params }: MatchPageProps) {
  const { matchUuid } = await params;


  if (USE_TEST_DATA) {
    return (
      <MatchPageWrapper {...(await TEMP_getData())} />
    );
  }

  
  // fetching match data
  let pgnDownloadUrl: string;
  try {
    pgnDownloadUrl = (await getPublicGameMatchFile(matchUuid, COMPETITION_SLUG)).downloadLink?.uri ?? "";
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

  let gamePGN: GamePGN;
  try {
    const pgnResponse = await fetch(pgnDownloadUrl);
    if (!pgnResponse.ok) {
      throw new Error(`PGN download failed with status ${pgnResponse.status}.`);
    }

    gamePGN = await pgnResponse.json();

    // IMPORTANT: surgery on gamePGN:
    // for some reason the turn_count is wrong sometimes
    gamePGN.turn_count = gamePGN.actions.length - 1;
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

  // wanna get team elos/ranks but we have to fetch the entire leaderboard for that... bruh
  let leaderboardData: LeaderboardDto[];
  try {
    leaderboardData = await getLadderLeaderboardByCompetition(COMPETITION_SLUG, RANKED_LADDER);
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
    <MatchPageWrapper
    gamePGN={gamePGN}
    matchMetadata={matchMetadata}
    pgnDownloadUrl={pgnDownloadUrl}
    mapData={buildMapInfoFromPGN(gamePGN)}
    teamAStats={teamAStats}
    teamBStats={teamBStats} />
  );
}


// just for local testing!
async function TEMP_getData(): Promise<{
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  mapData: MapDataOptionalSpawnpts;
  teamAStats: LeaderboardDto;
  teamBStats: LeaderboardDto;
}> {
  const gamePGN = (await import("./TEMP_GAMEPGN.json")).default as unknown as GamePGN;
  const matchMetadata = (await import("./TEMP_MATCHMETADATA.json")).default as unknown as GameMatchDto;
  const teamAStats: LeaderboardDto = {
    glicko: 777,
    rank: 23,
    teamName: "Team A",
    teamQuote: "Team A Quote",
    teamUuid: "team-a-uuid",
    type: "regular" as LeaderboardDtoType,
  }
  const teamBStats: LeaderboardDto = {
    glicko: 666,
    rank: 42,
    teamName: "Team B",
    teamQuote: "Team B Quote",
    teamUuid: "team-b-uuid",
    type: "regular" as LeaderboardDtoType,
  };

  return {
    gamePGN,
    matchMetadata,
    pgnDownloadUrl: `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(gamePGN, null, 2))}`,
    mapData: buildMapInfoFromPGN(gamePGN),
    teamAStats,
    teamBStats,
  }
}