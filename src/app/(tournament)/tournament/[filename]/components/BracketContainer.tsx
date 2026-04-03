"use client";

import React from 'react';

import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { UpperBracketBoard } from './BracketBoardUpper';
import { LowerBracketBoard } from './BracketBoardLower';
import { useBracketUI } from '../../useBracket';
import { TournamentMenubar } from './TournamentMenubar';
import { MatchDetailsIsland } from './MatchDetailsIsland';
import { BracketBoardGrand } from './BracketBoardGrand';

/**
 * Wraps BracketBoard with zoom/pan functionality
 */
export const BracketContainer = () => {
  const { whichBracket } = useBracketUI();

  return (
    <div className="w-screen h-screen backdrop-brightness-50">
      <TournamentMenubar />

      <TransformWrapper 
      centerOnInit
      minScale={0.1} 
      maxScale={10}
      initialScale={0.5}
      limitToBounds
      doubleClick={{ disabled: true }}>
        <TransformComponent
        contentStyle={{ padding: 1000 }}
        wrapperStyle={{ width: "100%", height: "100%" }}>
          {whichBracket === "upper"? 
            <UpperBracketBoard /> 
          : whichBracket === "lower"?
            <LowerBracketBoard />
          : // else:
            <BracketBoardGrand />
          }
        </TransformComponent>
      </TransformWrapper>

      <MatchDetailsIsland />
    </div>

  );
};
