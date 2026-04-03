"use client";

import { Dir_t, GameTurn } from '@/gamerenderer/types';
import React from 'react';


const DIRECTION_TO_ARROW: Record<Dir_t, string> = {
  "UP": "△",
  "DOWN": "▽",
  "LEFT": "◁",
  "RIGHT": "▷",
};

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
  let nBeaconsPlaced = 0;
  const moveDirs: Dir_t[] = [];
  for (const action of props.actions) {
    if (action.name === "Paint") {
      nPaintActions++;
    } else if (action.name === "Move") {
      nMoveActions++;
      moveDirs.push(action.direction);
      if (action.place_beacon) {
        nBeaconsPlaced++;
      }
    }
  }

  const accentColor = props.player_parity === 1?
    'hsl(var(--team-blue-color))'
  :props.player_parity === -1?
    'hsl(var(--team-green-color))'
  :// else (should not happen):
    'hsl(var(--background))';

  const moveDirsDisplay = moveDirs.length > 0
    ? moveDirs.map((dir) => DIRECTION_TO_ARROW[dir]).join("")
    : "-";

  return (
    <div className='SidePanel-card' style={{borderColor: accentColor}}>
      <p className='text-center text-muted-foreground'>LATEST TURN</p>

      <div className='mt-2 flex flex-col gap-2'>
        <div className='text-center'>
          <p className='text-4xl leading-none' style={{ color: accentColor }}>
            {moveDirsDisplay}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            Move Dirs
          </p>
        </div>

        <div className='grid grid-cols-3 gap-2'>
        <div className='text-center'>
          <p className='text-5xl leading-none' style={{ color: accentColor }}>
            {nPaintActions}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            Painted
          </p>
        </div>

        <div className='text-center'>
          <p className='text-5xl leading-none' style={{ color: accentColor }}>
            {nMoveActions}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            Moves
          </p>
        </div>

        <div className='text-center'>
          <p className='text-5xl leading-none' style={{ color: accentColor }}>
            {nBeaconsPlaced}
          </p>
          <p className='mt-1 text-xs uppercase tracking-wide text-muted-foreground'>
            New Beacons
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};
