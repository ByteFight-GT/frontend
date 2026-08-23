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
  20: "3rem",
  30: "2.25rem",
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
    <div className={styles.TopSectionBar}>
      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamBlue}`}>
        <Image 
        src="/comps/bf2026/team_icons/a.svg"
        className="mr-4" 
        width={48} 
        height={48} 
        alt="^" />
        <div className={`${styles[ 'TopSection-blue-team-name' ]} truncate`}>
          <h2 className='truncate' style={{ fontSize: blueFontSize }}>
            {props.matchMetadata.teamAName}
          </h2>
          <div className={styles['TopSection-team-elo-rank']}>
            <EloDisplay value={props.teamAStats?.glicko ?? null} />
            <RankDisplay rank={props.teamAStats?.rank} />
          </div>
        </div>
      </div>

      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamGreen}`}>
        <div className={`${styles['TopSection-green-team-name']} truncate`}>
          <h2 className='truncate' style={{ fontSize: greenFontSize }}>
            {props.matchMetadata.teamBName}
          </h2>
          <div className={`${styles['TopSection-team-elo-rank']} justify-end`}>
            <EloDisplay value={props.teamBStats?.glicko ?? null} />
            <RankDisplay rank={props.teamBStats?.rank} />
          </div>
        </div>
        <Image 
        src="/comps/bf2026/team_icons/b.svg" 
        className="ml-4"
        width={48} 
        height={48}
        alt="*" />
      </div>
    </div>
  );
};
