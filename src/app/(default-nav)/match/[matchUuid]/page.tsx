import { getGameMatchByUuid, getPublicGameMatchFile } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { notFound } from 'next/navigation';
import React from 'react';
import { MatchPageWrapper } from './components/MatchPageWrapper';
import { GameMatchDto } from '@/api/model';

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


export default async function MatchPage({ params }: MatchPageProps) {
  const { matchUuid } = await params;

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

    throw err; // should go to error.tsx
  }

  return (
    <MatchPageWrapper
    gamePGN={gamePGN}
    teamBlueName={matchMetadata.teamAName}
    teamGreenName={matchMetadata.teamBName} />
  )
}