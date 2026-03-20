"use client";

import TeamName from '@/components/team-name';
import React from 'react';

type TeamNameHolderProps = {
  type: "matched"
  teamName: string;
  teamUuid: string;
} | {
  type: "bye" | "tbd"
};

export const TeamNameHolder = (props: TeamNameHolderProps) => {

  return (
    <div className='tournament-team-name-holder'>
      {props.type === "matched"?
        <TeamName
        competitionSlug={'bf2026' /*tournament.competitionSlug*/}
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
