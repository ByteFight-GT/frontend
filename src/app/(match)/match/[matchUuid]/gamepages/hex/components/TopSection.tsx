"use client";

import React from 'react';
import { EloDisplay, RankDisplay } from '@/components';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { COLORS } from '@/gamerenderer/competitions/hex';

import styles from '../styles.module.css';


type TopSectionProps = {
  matchMetadata: GameMatchDto;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

// maps #chars to font size to use
// keys are upper bound of each size.
// smaller than the other games' since the wide board leaves a narrow sidebar
const FONT_SIZE_THRESHOLDS = {
  12: "1.75rem",
  24: "1.5rem",
  36: "1.25rem",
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

/** a hexagon in each player's color, matching the filled cells on the board */
export const Stone = ({ color, label }: { color: string; label: string }) => (
  <span
  title={label}
  aria-label={label}
  className='inline-block flex-shrink-0'
  style={{
    // pointy-top hexagon, same shape as the filled cells on the board
    width: '0.78em',
    height: '0.9em',
    backgroundColor: color,
    clipPath: 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)',
  }} />
);

export const TopSection = (props: TopSectionProps) => {

  const AFontSize = getFontSize(props.matchMetadata.teamAName);
  const BFontSize = getFontSize(props.matchMetadata.teamBName);

  return (
    <div className={styles.TopSectionBar}>
      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamA} truncate`} style={{ fontSize: AFontSize }}>
        <Stone color={COLORS.pieceA} label="Red: connects top and bottom" />
        <h2 className='truncate'>
          {props.matchMetadata.teamAName}
        </h2>
        <div className='flex items-center gap-2 text-[0.75em]'>
          <EloDisplay value={props.teamAStats?.glicko ?? null} />
          <RankDisplay rank={props.teamAStats?.rank} />
        </div>
      </div>

      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamB} truncate`} style={{ fontSize: BFontSize }}>
        <Stone color={COLORS.pieceB} label="Blue: connects left and right" />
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
