import React from 'react';
import { getGameMatchByUuid, getLadderLeaderboardByCompetition, getPublicGameMatchFile } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { notFound } from 'next/navigation';
import { MatchPageWrapper } from './components/MatchPageWrapper';
import { GameMatchDto, LeaderboardDto, LeaderboardDtoType } from '@/api/model';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { buildMapInfoFromPGN } from '@/app/util/util';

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
const COMPETITION_SLUG = "bf2026";
const RANKED_LADDER = "ranked";

const USE_TEST_DATA = false;

export default async function MatchPage({ params }: MatchPageProps) {
  const { matchUuid } = await params;


  if (USE_TEST_DATA) {
    return (
      <MatchPageWrapper {...(await TEMP_getData())} />
    );
  }

  
  // fetching match data
  let gamePGN: string;
  let matchMetadata: GameMatchDto;
  try {
    const PGNDownloadUrl = (await getPublicGameMatchFile(matchUuid, COMPETITION_SLUG)).downloadLink?.uri;
    if (!PGNDownloadUrl) {
      throw new Error("Couldn't find game data for this match!");
    }
    
    gamePGN = await (await fetch(PGNDownloadUrl)).json();
    matchMetadata = await getGameMatchByUuid(matchUuid);
  } catch (err: unknown) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }

    if (err instanceof Error) {
      throw new Error(`Error fetching game/match data: ${err.message}`);
    } else {
      throw new Error(`Unknown error while fetching game/match data: ${err}`,);
    }
  }

  // try parsing and error if the pgn is invalid
  let gamePGNParsed: GamePGN;
  try {
    gamePGNParsed = JSON.parse(gamePGN);
  } catch {
    throw new Error("Invalid game PGN format detected!");
  }

  // wanna get team elos/ranks but we have to fetch the entire leaderboard for that... bruh
  const leaderboardData = await getLadderLeaderboardByCompetition(COMPETITION_SLUG, RANKED_LADDER);
  const teamAStats = leaderboardData.find(team => team.teamUuid === matchMetadata.teamAUuid);
  const teamBStats = leaderboardData.find(team => team.teamUuid === matchMetadata.teamBUuid);

  return (
    <MatchPageWrapper
    gamePGN={gamePGNParsed}
    matchMetadata={matchMetadata}
    mapData={buildMapInfoFromPGN(gamePGNParsed)}
    teamAStats={teamAStats}
    teamBStats={teamBStats} />
  );
}


// just for local testing!
async function TEMP_getData(): Promise<{
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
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
    mapData: buildMapInfoFromPGN(gamePGN),
    teamAStats,
    teamBStats,
  }
}