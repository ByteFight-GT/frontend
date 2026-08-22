"use client";

import React from 'react';
import { DownloadIcon, EyeIcon, EyeOffIcon } from 'lucide-react';

import { GameMatchDto } from '@/api/model';
import { word } from '@/app/util/util';
import { Button } from '@/components';
import { GamePGN } from '@/gamerenderer/competitions/bf2026';

import styles from './sidepanel.module.css';


export type MatchResultState = 'blue' | 'green' | 'draw' | null;

type GameResultPanelProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  matchResult: MatchResultState;
  setMatchResult: React.Dispatch<React.SetStateAction<MatchResultState>>;
};

export const GameResultPanel = (props: GameResultPanelProps) => {
  const isResultHidden = props.matchResult === null;

  const resolvedMatchResult: Exclude<MatchResultState, null> = props.gamePGN.result === 'PLAYER_1'
    ? 'blue'
  : props.gamePGN.result === 'PLAYER_2'
    ? 'green'
  : 'draw';

  const winnerText = props.gamePGN.result === 'PLAYER_1'?
    props.matchMetadata.teamAName 
  :props.gamePGN.result === 'PLAYER_2'?
    props.matchMetadata.teamBName
  :// else:
    'Draw';

  return (
    <div className={styles['SidePanel-card']}>
      <div>
        <div className='flex items-center justify-center gap-2 mb-2'>
          <p className='text-center text-muted-foreground'>GAME RESULT</p>
          <button
          onClick={() => props.setMatchResult((prev) => prev === null ? resolvedMatchResult : null)}
          aria-label={isResultHidden? 'Show game result' : 'Hide game result'}
          title={isResultHidden? 'Show game result' : 'Hide game result'}>
            {isResultHidden? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        
        <div>
          <h3 className={`text-center font-bold text-3xl ${isResultHidden? 'text-muted-foreground' : 'text-primary'}`}>
            {isResultHidden? "<hidden>" : winnerText}
          </h3>
          <p className='text-center'>
            <span className='text-muted-foreground'>by </span>
            <span className='text-foreground'>{isResultHidden? '???' : props.gamePGN.reason}</span>
            <span className='text-muted-foreground'> in </span>
            <span className='text-foreground'>{isResultHidden? '???' : word(props.gamePGN.turn_count, 'turn', 'turns')}</span>
          </p>
        </div>
      </div>

      <hr className='my-4' />


      <div>
        <ResultPanelDetail label='id' value={props.matchMetadata.uuid} />
        <ResultPanelDetail label='type' value={props.matchMetadata.reason} />
        <ResultPanelDetail label='finished at' value={new Date(props.matchMetadata.finishedAt).toLocaleString()} />
        <ResultPanelDetail label='competition' value={props.matchMetadata.competitionSlug} />
        <ResultPanelDetail label='engine ver' value={props.gamePGN.engine_version} />
      </div>

      <Button asChild className='w-full mt-4' variant="secondary">
        <a href={props.pgnDownloadUrl} download={`match-${props.matchMetadata.uuid}.json`}>
          <DownloadIcon /> Download PGN
        </a>
      </Button>
    </div>
  );
};

type ResultPanelDetailProps = {
  label: string;
  value: React.ReactNode;
};
const ResultPanelDetail = (props: ResultPanelDetailProps) => {
  return (
    <div className='flex gap-8 items-center justify-between'>
      <span className='flex-shrink-0 text-sm truncate text-muted-foreground'>{props.label}</span>
      <span 
      title={typeof props.value === 'string'? props.value : undefined} 
      className='flex-grow truncate text-right text-sm text-secondary-foreground'>
        {props.value}
      </span>
    </div>
  );
};
