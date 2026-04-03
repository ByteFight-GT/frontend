"use client";

import React from 'react';
import Image from 'next/image';
import { EloDisplay } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';
import { GameMatchDto, LeaderboardDto } from '@/api/model';

type TopSectionProps = {
  matchMetadata: GameMatchDto;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

// maps #chars to font size to use
// scuffed ik but idc lmao.
// keys are upper bound of each size
const FONT_SIZE_THRESHOLDS = {
  12: "3rem",
  32: "2.25rem",
  40: "1.5rem",
} as const; // everything else uses 1rem

export function getFontSize(str: string): string {
  const length = str.length;
  for (const threshold in FONT_SIZE_THRESHOLDS) {
    if (length <= parseInt(threshold)) {
      return FONT_SIZE_THRESHOLDS[threshold];
    }
  }
  return "1rem";
}

export const TopSection = (props: TopSectionProps) => {

  const blueFontSize = getFontSize(props.matchMetadata.teamAName);
  const greenFontSize = getFontSize(props.matchMetadata.teamBName);

  return (
    <div className='TopSectionBar'>
      <div className='TopSectionTeam TopSectionTeamBlue'>
        <Image 
        src="/blue_team_icon.svg"
        className="mr-4" 
        width={48} 
        height={48} 
        alt="^" />
        <div className='TopSection-blue-team-name truncate'>
          <h2 className='truncate' style={{ fontSize: blueFontSize }}>
            {props.matchMetadata.teamAName}
          </h2>
          <div className='TopSection-team-elo-rank'>
            <EloDisplay value={props.teamAStats?.glicko ?? null} />
            <RankDisplay rank={props.teamAStats?.rank} />
          </div>
        </div>
      </div>

      <div className='TopSectionTeam TopSectionTeamGreen'>
        <div className='TopSection-green-team-name truncate'>
          <h2 className='truncate' style={{ fontSize: greenFontSize }}>
            {props.matchMetadata.teamBName}
          </h2>
          <div className='TopSection-team-elo-rank justify-end'>
            <EloDisplay value={props.teamBStats?.glicko ?? null} />
            <RankDisplay rank={props.teamBStats?.rank} />
          </div>
        </div>
        <Image 
        src="/green_team_icon.svg" 
        className="ml-4"
        width={48} 
        height={48}
        alt="*" />
      </div>
    </div>
  );
};
