"use client";

import { TeamName } from '@/components';
import React from 'react';
import { DEFAULT_COMPETITION_SLUG } from '@/utils/competition';

type TeamNameHolderProps = {
  type: "matched"
  teamName: string;
  teamUuid: string;
} | {
  type: "bye"
};

type TeamNameHolderWithScoreProps = TeamNameHolderProps & {
  score?: number | null;
};

export const TeamNameHolder = (props: TeamNameHolderWithScoreProps) => {
  const scoreText = props.score ?? "-";

  return (
    <div className='tournament-team-name-holder'>
      {props.type === "matched"?
        <div className='flex w-full items-center gap-2'>
          <TeamName
          className="truncate"
          competitionSlug={DEFAULT_COMPETITION_SLUG /*tournament.competitionSlug*/}
          teamUuid={props.teamUuid}
          teamName={props.teamName}
          teamType="regular" />
          <span className="ml-auto flex-shrink-0 font-semibold tabular-nums">&emsp;{scoreText}</span>
        </div>

      :
        <span className="text-muted-foreground">BYE</span>
      }
    </div>
  );
};
