"use client";

import { GameMatchDto } from '@/api/model';
import { GamePGN } from '@/gamerenderer/types';
import React from 'react';

type GameResultPanelProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
};

export const GameResultPanel = (props: GameResultPanelProps) => {
  return (
    <div className='GameResultPanel'>
      <h3>
        {props.gamePGN.result === "PLAYER_1"?
          `${props.matchMetadata.teamAName} won` :
        props.gamePGN.result === "PLAYER_2"?
          `${props.matchMetadata.teamBName} won` 
        : // else
          "Draw"
        }
      </h3>
      <div className='flex items-center flex-wrap gap-1'>
        <ResultPanelDetail label='id' value={props.matchMetadata.uuid} />
        <ResultPanelDetail label='type' value={props.matchMetadata.reason} />
        <ResultPanelDetail label='finished' value={props.matchMetadata.finishedAt} />
        <ResultPanelDetail label='competition' value={props.matchMetadata.competitionSlug} />
        <ResultPanelDetail label='cpu' value={props.gamePGN.cpu} />
      </div>
    </div>
  );
};

type ResultPanelDetailProps = {
  label: string;
  value: React.ReactNode;
};
const ResultPanelDetail = (props: ResultPanelDetailProps) => {
  return (
    <div>
      <span className='text-sm text-muted-foreground'>{props.label}{' '}</span>
      <span className='text-sm text-foreground'>{props.value}</span>
    </div>
  );
};
