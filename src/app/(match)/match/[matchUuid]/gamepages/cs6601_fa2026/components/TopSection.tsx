"use client";

import React from 'react';
import Image from 'next/image';
import { EloDisplay, RankDisplay } from '@/components';
import { GameMatchDto, LeaderboardDto } from '@/api/model';

import styles from '../styles.module.css';


type TopSectionProps = {
  matchMetadata: GameMatchDto;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

// maps #chars to font size to use
// scuffed ik but idc lmao.
// keys are upper bound of each size
const FONT_SIZE_THRESHOLDS = {
  20: "2.5rem",
  30: "2rem",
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

  const AFontSize = getFontSize(props.matchMetadata.teamAName);
  const BFontSize = getFontSize(props.matchMetadata.teamBName);

  return (
    <div className={styles.TopSectionBar}>
      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamA} truncate`} style={{ fontSize: AFontSize }}>
        <Image unoptimized className="[image-rendering:pixelated]" src="/comps/cs6601_fa2026/team_black.png" alt="Black" width={16} height={16} />
        <h2 className='truncate'>
          {props.matchMetadata.teamAName}
        </h2>
        <div className='flex items-center gap-2 text-[0.75em]'>
          <EloDisplay value={props.teamAStats?.glicko ?? null} />
          <RankDisplay rank={props.teamAStats?.rank} />
        </div>
      </div>

      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamB} truncate`} style={{ fontSize: BFontSize }}>
        <Image unoptimized className="[image-rendering:pixelated]" src="/comps/cs6601_fa2026/team_white.png" alt="White" width={16} height={16} />
        <h2 className='truncate'>
          {props.matchMetadata.teamBName}
        </h2>
        <div className='flex items-center gap-2 text-[0.75em]'>
          <EloDisplay value={props.teamBStats?.glicko ?? null} />
          <RankDisplay rank={props.teamBStats?.rank} />
        </div>
      </div>
    </div>
  );
};
