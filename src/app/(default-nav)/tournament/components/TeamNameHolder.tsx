"use client";

import TeamName from '@/components/team-name';
import React from 'react';
import { useBracket } from '../hooks';

type TeamNameHolderProps = {
  type: "assigned"
  teamName: string;
  teamUuid: string;
} | {
  type: "bye" | "tbd"
}; // empty = bye/unassigned

export const TeamNameHolder = (props: TeamNameHolderProps) => {

  const {tournament} = useBracket();

  return (
    <div className='tournament-team-name-holder'>
      {props.type === "assigned"?
        <TeamName
        competitionSlug={tournament.competitionSlug}
        teamUuid={props.teamUuid}
        teamName={props.teamName}
        teamType="regular" />
  
      :props.type === "bye"?
        <span className="tournament-team-name-holder-bye">BYE</span>
  
      :// else:
        <span className="tournament-team-name-holder-tbd">TBD</span>
      }
    </div>
  );
};
