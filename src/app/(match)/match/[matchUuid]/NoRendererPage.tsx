'use client';

import React from 'react';
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react';

import { Button } from '@/components';
import { downloadStringData } from '@/app/util/util';
import type { GameMatchDtoStatus } from '@/api/model';

import { CommonMatchPageProps } from './types';


const MATCH_STATUS_LABELS: Record<GameMatchDtoStatus, string> = {
  created: 'Created',
  scheduling: 'Scheduling',
  waiting: 'Waiting',
  in_progress: 'In progress',
  failed: 'Failed',
  team_a_win: 'Team A win',
  team_b_win: 'Team B win',
  draw: 'Draw',
  submission_valid: 'Submission valid',
  submission_invalid: 'Submission invalid',
};


export function NoRendererPage(props: CommonMatchPageProps) {
  const { gamePGN, matchMetadata } = props;
  const statusLabel = matchMetadata.status
    ? MATCH_STATUS_LABELS[matchMetadata.status]
    : 'Unknown';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
      <h1 className='text-xl font-bold'>No renderer available</h1>

      <p className="text-muted-foreground text-center max-w-prose">
        Sorry, a renderer for matches from{' '}
        <span className="text-foreground">
          {matchMetadata.competitionSlug || 'this competition'}
        </span>{' '}
        isn't available yet. You can still download the raw
        match file below.
      </p>

      <p className="text-muted-foreground text-center">
        <span className="text-foreground">{matchMetadata.teamAName}</span> vs{' '}
        <span className="text-foreground">{matchMetadata.teamBName}</span>
        <br />
        Status: <span className="text-foreground">{statusLabel}</span>
      </p>

      <div className='flex gap-2 items-center flex-wrap justify-center'>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeftIcon /> Go Back
        </Button>
        <Button onClick={() => downloadStringData(JSON.stringify(gamePGN, null, 2), `match-${matchMetadata.uuid}.json`)}>
          <DownloadIcon /> Download JSON
        </Button>
      </div>
    </div>
  );
}
