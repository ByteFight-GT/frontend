"use client";

import React from 'react';
import type { TournamentMatch } from '../../types';
import { CheckIcon } from 'lucide-react';
import Link from 'next/link';
import { useBracketLayout } from '../../useBracket';


/* delay because if it updates instantly then users can see 
the result flashing in before the redirect happens lol */
const REVEAL_GAME_RESULT_DELAY_MS = 2000; // LOW FOR TESTING.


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
  const isMatchFullyUnveiled = currentProgress >= match.games.length;
  
  const slotClassName = 
    isCompleted? (
      match.games[gameNumber-1].gameMatchStatus === "team_a_win"? 
        "blue-win"
      : match.games[gameNumber-1].gameMatchStatus === "team_b_win"?
        "green-win"
      :
        "draw"
    ) : isNext?  
      "is-next"
    : 
      "is-locked";
      
  const handleClick = React.useCallback(() => {
    if (isNext) {
      // update the unveiled game count to at least exist if not already
      setTimeout(onClickNext, REVEAL_GAME_RESULT_DELAY_MS);
    }
  }, [isNext, onClickNext]);

  const correspondingGameId = match.games[gameNumber - 1]?.gameMatchUuid;

  // console.log(`slot ${gameNumber} for match ${match.matchId}: isCompleted=${isCompleted}, isNext=${isNext}, isLocked=${isLocked}, correspondingGameId=${correspondingGameId}`);


  // case where we CAN go to a game (link enabled)
  if (!isLocked && correspondingGameId) {
    return (
      <Link 
      target="_blank"
      onClick={handleClick}
      rel="noopener noreferrer"
      className={`mdi-game-slot ${slotClassName}`}
      href={`https://bytefight.org/compete/${tournament.competitionSlug}/match/${correspondingGameId}`}>
        {isCompleted && <CheckIcon className='mr-2' />}
        {gameNumber}
      </Link>
    );
  }

  // other cases: locked or skipped
  return (
    <button type="button" className="mdi-game-slot text-muted-foreground" disabled>
      {isMatchFullyUnveiled? "/" : "?"}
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
