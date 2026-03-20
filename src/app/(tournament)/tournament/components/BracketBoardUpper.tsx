"use client";

import React from 'react';
import { useBracket } from '../useBracket';
import { LoadingBlock } from '@/components/loading-block';
import MatchCard from './MatchCard';
import { MatchDetailsPopup } from './MatchDetailsPopup';
import type { TournamentMatch } from '../types';


/**
 * Main container that holds tournament display (cards, lines, etc)
 * Should be placed in a zoom-pan-pinch to allow for moving around
 */
export const UpperBracketBoard = () => {
  const [selectedMatch, setSelectedMatch] = React.useState<TournamentMatch | null>(null);

  const {
    bracketManagerRef,
    ready,
    upperBracketCardPositions,
    upperBracketBoundingBox,
  } = useBracket();

  
  const upperBracket = React.useMemo(() => {
    if (!bracketManagerRef.current) return null;
    return bracketManagerRef.current.unsortedMatches.filter(match => match.bracketType === "WINNERS");
  }, [ready, bracketManagerRef]);

  if (!upperBracket || !upperBracketBoundingBox) {
    return (
      <div className='w-screen h-screen flex items-center justify-center'>
        <LoadingBlock />
      </div>
    );
  }

  return (
    <div style={{
      position: 'relative',
      width: upperBracketBoundingBox.x,
      height: upperBracketBoundingBox.y
    }}>
      {
        upperBracket.map(match => {
          const pos = upperBracketCardPositions[match.matchId];
          return (
            <div 
            key={match.matchId}
            style={{
              position: 'absolute',
              top: pos.y,
              left: pos.x,
            }}>
              <MatchCard data={match} onClick={setSelectedMatch} />
            </div>
          )
        })
      }

      <MatchDetailsPopup
        open={selectedMatch !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedMatch(null);
        }}
        match={selectedMatch}
      />
    </div>
  );
};
