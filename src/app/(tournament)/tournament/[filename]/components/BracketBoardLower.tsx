"use client";

import React from 'react';
import { useBracketLayout } from '../../useBracket';
import { LoadingBlock } from '@/components/loading-block';
import MatchCard from './MatchCard';


/**
 * Main container that holds tournament display (cards, lines, etc)
 * Should be placed in a zoom-pan-pinch to allow for moving around
 */
export const LowerBracketBoard = () => {
  const {
    bracketManagerRef,
    ready,
    lowerBracketCardPositions,
    lowerBracketBoundingBox,
  } = useBracketLayout();

  
  const lowerBracket = React.useMemo(() => {
    if (!bracketManagerRef.current) return null;
    return bracketManagerRef.current.unsortedMatches.filter(match => match.bracketType === "LOSERS");
  }, [ready]);

  if (!lowerBracket || !lowerBracketBoundingBox) {
    return (
      <div className='w-screen h-screen flex items-center justify-center'>
        <LoadingBlock />
      </div>
    );
  }

  return (
    <div style={{
      position: 'relative',
      width: lowerBracketBoundingBox.x,
      height: lowerBracketBoundingBox.y
    }}>
      {
        lowerBracket.map(match => {
          const pos = lowerBracketCardPositions[match.matchId];
          return (
            <div 
            key={match.matchId}
            style={{
              position: 'absolute',
              top: pos.y,
              left: pos.x,
            }}>
              <MatchCard data={match} />
            </div>
          )
        })
      }
    </div>
  );
};
