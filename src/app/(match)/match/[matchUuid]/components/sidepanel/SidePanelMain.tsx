"use client";

import React from 'react';
import './sidepanel.css';

import { GameInfo } from './GameInfo';
import { GameMatchDto } from '@/api/model';
import { GameResultPanel } from './ResultBar';
import { GamePGN } from '@/gamerenderer/types';

type SidePanelMainProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
};

export const SidePanelMain = (props: SidePanelMainProps) => {

  return (
    <div className='SidePanelMain'>

      <div className='flex items-center justify-between gap-2'>
        <h2 className='SidePanelMain-blue-team-name'>{props.matchMetadata.teamAName}</h2>
        <h2 className='SidePanelMain-green-team-name'>{props.matchMetadata.teamBName}</h2>
      </div>

      <GameInfo />

      <GameResultPanel gamePGN={props.gamePGN} matchMetadata={props.matchMetadata} />

    </div>
  );
};
