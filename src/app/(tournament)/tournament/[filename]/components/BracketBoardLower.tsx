"use client";

import React from 'react';
import { useBracketLayout } from '../../useBracket';
import { LoadingBlock } from '@/components/loading-block';
import MatchCard from './MatchCard';
import { getConnectorLines } from '../../BracketManager';
import ConnectorLine from './ConnectorLine';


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

  const connectors = React.useMemo(() => {
    if (!bracketManagerRef.current) {
      return [];
    }

    return getConnectorLines(
      bracketManagerRef.current.lowerBracket,
      bracketManagerRef.current.matchIdToParents,
      lowerBracketCardPositions,
    );
  }, [ready, lowerBracketCardPositions]);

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
      <svg
      width={lowerBracketBoundingBox.x}
      height={lowerBracketBoundingBox.y}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
      }}>
        {connectors.map(connector => (
          <ConnectorLine
          key={`${connector.src.x}-${connector.src.y}-${connector.dest.x}-${connector.dest.y}`}
          startX={connector.src.x}
          startY={connector.src.y}
          endX={connector.dest.x}
          endY={connector.dest.y}
          srcMatch={connector.srcMatch}
          destMatch={connector.destMatch} />
        ))}
      </svg>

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
              zIndex: 1,
            }}>
              <MatchCard data={match} />
            </div>
          )
        })
      }
    </div>
  );
};
