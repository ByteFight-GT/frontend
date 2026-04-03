"use client";

import React from 'react';
import { LoadingBlock } from '@/components/loading-block';
import { useBracketGameState, useBracketLayout } from '../../useBracket';
import { MATCH_CARD_WIDTH, ROUND_GAP } from '../../BracketManager';
import MatchCard from './MatchCard';

export const BracketBoardGrand = () => {
  
  const { bracketManagerRef } = useBracketLayout();
  const { isMatchAndParentsFullyUnveiled } = useBracketGameState();

  const grandFinalMatches = bracketManagerRef.current?.grandFinalMatches;

  if (!grandFinalMatches) {
    return (
      <div className='w-screen h-screen flex items-center justify-center'>
        <LoadingBlock />
      </div>
    );
  }
  
  return (
    <div className='relative'>
      {/* first one, always at least guaranteed */}
      <div className='absolute top-0 left-0'>
        <MatchCard data={grandFinalMatches[0]} />
      </div>

      {/* show round 2 if it exists, 
      the previous grand finals is fully completed,
      AND we even need to show it in the first place
      (this one wasnt SKIPPED) */}
      {(
        grandFinalMatches?.[1] && 
        isMatchAndParentsFullyUnveiled(grandFinalMatches[1].matchId) &&
        grandFinalMatches[1].state !== "SKIPPED"
       ) && (
        <div className='absolute top-0' style={{ left: MATCH_CARD_WIDTH + ROUND_GAP }}>
          <MatchCard data={grandFinalMatches[1]} />
        </div>
      )}
    </div>
  );
};
