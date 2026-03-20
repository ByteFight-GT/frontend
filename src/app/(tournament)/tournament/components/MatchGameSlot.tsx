"use client";

import React from 'react';
import type { TournamentMatch } from '../types';
import { CheckIcon } from 'lucide-react';
import Link from 'next/link';
import { useBracketLayout } from '../useBracket';

interface MatchGameSlotProps {
  gameNumber: number;
  currentProgress: number;
  match: TournamentMatch;
  onClickNext: () => void;
}

function MatchGameSlotComponent({
  gameNumber,
  currentProgress,
  match,
  onClickNext,
}: MatchGameSlotProps) {

  const { tournament } = useBracketLayout();

  const isCompleted = gameNumber <= currentProgress;
  const isNext = gameNumber === currentProgress + 1;
  const isLocked = gameNumber > currentProgress + 1;
  
  const slotClassName = isCompleted
    ? match.games[gameNumber-1].gameMatchStatus === "team_a_win"
    ? "blue-win"
    : "green-win"
    : isNext
      ? "is-next"
      : "is-locked";
      
  const handleClick = React.useCallback(() => {
    if (isNext) {
      onClickNext();
    }
  }, [isNext, onClickNext]);

  const correspondingGameId = match.games[gameNumber - 1].gameMatchUuid;

  return (
    <button
      type="button"
      className={`mdi-game-slot ${slotClassName}`}
      disabled={!isNext}
      onClick={handleClick}
    >
      {isLocked ? (
        <div className="flex items-center justify-center w-full h-full text-2xl font-bold text-muted-foreground">
          ?
        </div>
      ) : (
        correspondingGameId?
          <Link 
          href={`/compete/${tournament.competitionSlug}/match/${correspondingGameId}`}
          className="flex items-center justify-center w-full h-full text-2xl font-semibold text-[hsl(var(--complementary))] hover:underline">
            {isCompleted && <CheckIcon className='mr-2' />}
            Game {gameNumber}
          </Link>
        :
          <div className="flex items-center justify-center w-full h-full text-2xl font-semibold">
            {isCompleted && <CheckIcon className='mr-2' />}
            Game {gameNumber}
          </div>
      )}
    </button>
  );
}

export const MatchGameSlot = React.memo(MatchGameSlotComponent, (prevProps, nextProps) => {
  // Only re-render if gameNumber, currentProgress, or match.matchId changes
  return (
    prevProps.gameNumber === nextProps.gameNumber &&
    prevProps.currentProgress === nextProps.currentProgress &&
    prevProps.match.matchId === nextProps.match.matchId
  );
});

MatchGameSlot.displayName = 'MatchGameSlot';
