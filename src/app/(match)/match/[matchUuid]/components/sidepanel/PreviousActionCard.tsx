"use client";

import { GameTurn } from '@/gamerenderer/types';
import React from 'react';

type PreviousActionCardProps = {
  actions: GameTurn;
  player_parity: number; // 0 on null turn (turn 0), 1=blue, -1=green for all subsequent ones
};

export const PreviousActionCard = (props: PreviousActionCardProps) => {

  if (props.actions === "NONE") {
    return (
      <div className='SidePanel-card'>
        <p className='text-center text-muted-foreground'>Game not started yet</p>
      </div>
    );
  }

  // calculate stuff about the turn
  let nPaintActions = 0;
  let nMoveActions = 0;
  for (const action of props.actions) {
    if (action.name === "Paint") {
      nPaintActions++;
    } else if (action.name === "Move") {
      nMoveActions++;
    }
  }

  const accentColor = props.player_parity === 1?
    'hsl(var(--team-blue-color))'
  :props.player_parity === -1?
    'hsl(var(--team-green-color))'
  :// else (should not happen):
    'hsl(var(--background))';

  return (
    <div className='SidePanel-card' style={{borderColor: accentColor}}>
      <p className='text-center text-muted-foreground'>LATEST TURN</p>

      <div className='mt-2 flex items-center justify-around'>
        <div className='text-center'>
          <p className='text-4xl font-bold leading-none' style={{ color: accentColor }}>
            {nPaintActions}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            Paint
          </p>
        </div>

        <div className='text-center'>
          <p className='text-4xl font-bold leading-none' style={{ color: accentColor }}>
            {nMoveActions}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            Moves
          </p>
        </div>
      </div>
    </div>
  );
};
