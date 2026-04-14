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
export const UpperBracketBoard = () => {
  const {
    bracketManagerRef,
    ready,
    upperBracketCardPositions,
    upperBracketBoundingBox,
  } = useBracketLayout();

  
  const upperBracket = React.useMemo(() => {
    if (!bracketManagerRef.current) return null;
    return bracketManagerRef.current.unsortedMatches.filter(match => match.bracketType === "WINNERS");
  }, [ready]);

  const connectors = React.useMemo(() => {
    if (!bracketManagerRef.current) {
      return [];
    }

    return getConnectorLines(
      bracketManagerRef.current.upperBracket,
      bracketManagerRef.current.matchIdToParents,
      upperBracketCardPositions,
    );
  }, [ready, upperBracketCardPositions]);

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
      <svg
      width={upperBracketBoundingBox.x}
      height={upperBracketBoundingBox.y}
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
        upperBracket.map(match => {
          const pos = upperBracketCardPositions[match.matchId];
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
