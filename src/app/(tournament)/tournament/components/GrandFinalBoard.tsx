"use client";

import React from 'react';
import { useBracketGameState, useBracketLayout } from '../useBracket';
import MatchCard from './MatchCard';
import { MATCH_CARD_WIDTH, ROUND_GAP } from '../BracketManager';
import { LoadingBlock } from '@/components/loading-block';

export const GrandFinalBoard = () => {
  
  const { bracketManagerRef } = useBracketLayout();
  const { isMatchFullyUnveiled } = useBracketGameState();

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
      <div 
      style={{
        position: 'absolute',
        top: 0,
        left: 0
      }}>
        <MatchCard data={grandFinalMatches[0]} />
      </div>

      {/* show round 2 if it exists and the previous grand finals is fully completed */}
      {grandFinalMatches?.[1] && isMatchFullyUnveiled(grandFinalMatches[1].matchId) && (
        <div 
        style={{
          position: 'absolute',
          top: 0,
          left: MATCH_CARD_WIDTH + ROUND_GAP,
        }}>
          <MatchCard data={grandFinalMatches[1]} />
        </div>
      )}
    </div>
  );
};
