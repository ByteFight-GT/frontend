"use client";

import { EloDisplay } from '@/components/elo-display';
import TeamName from '@/components/team-name';
import React from 'react';

type TeamNameHolderProps = {
  type: "matched"
  teamName: string;
  teamUuid: string;
} | {
  type: "bye" | "tbd"
};

type TeamNameHolderWithScoreProps = TeamNameHolderProps & {
  score?: number | null;
};

export const TeamNameHolder = (props: TeamNameHolderWithScoreProps) => {
  const scoreText = props.score ?? "-";

  return (
    <div className='tournament-team-name-holder'>
      {props.type === "matched"?
        <>
          <div className='flex w-full items-center gap-2'>
            <TeamName
            competitionSlug={'bf2026' /*tournament.competitionSlug*/}
            teamUuid={props.teamUuid}
            teamName={props.teamName}
            teamType="regular" />
            <div className='flex-shrink-0'>
              <EloDisplay value={777} />
            </div>
            <span className="ml-auto flex-shrink-0 font-semibold tabular-nums">{scoreText}</span>
          </div>
        </>
  
      :props.type === "bye"?
        <span className="text-muted-foreground">BYE</span>
  
      :// else:
        <span className="text-muted-foreground">TBD</span>
      }
    </div>
  );
};
