"use client";

import React from 'react';
import { GameMatchDto } from '@/api/model/gameMatchDto';
import Image from 'next/image';
import { EloDisplay } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';

type TopSectionProps = {
  matchMetadata: GameMatchDto;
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
        <div className='truncate'>
          <h2 
          className='SidePanel-blue-team-name truncate' 
          style={{ fontSize: blueFontSize }}>
            {props.matchMetadata.teamAName}
          </h2>
          <div className='SidePanel-team-elo-rank'>
            <EloDisplay value={777} />
            <RankDisplay rank={23} />
          </div>
        </div>
      </div>

      <div className='TopSectionTeam TopSectionTeamGreen'>
        <div className='truncate'>
          <h2 
          className='SidePanel-green-team-name truncate' 
          style={{ fontSize: greenFontSize }}>
            {props.matchMetadata.teamBName}
          </h2>
          <div className='SidePanel-team-elo-rank justify-end'>
            <EloDisplay value={777} />
            <RankDisplay rank={23} />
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
