"use client";

import React from 'react';
import { EloDisplay, RankDisplay } from '@/components';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { COLORS } from '@/gamerenderer/competitions/connect4';

import styles from '../styles.module.css';


type TopSectionProps = {
  matchMetadata: GameMatchDto;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

// maps #chars to font size to use
// keys are upper bound of each size.
// smaller than the other games' since the 7-wide board leaves a narrow sidebar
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

/** the disc each player drops, lettered to match what's drawn on the board */
export const Disc = ({ color, letter }: { color: string; letter: string }) => (
  <span
  title={`Player ${letter}`}
  aria-label={`Player ${letter}`}
  className='inline-flex flex-shrink-0 items-center justify-center rounded-full font-bold'
  style={{
    width: '0.9em',
    height: '0.9em',
    backgroundColor: color,
    color: COLORS.pieceLabel,
    fontSize: '0.8em',
    lineHeight: 1,
    boxShadow: `0 0 0 0.1em ${color}40`,
  }}>
    {letter}
  </span>
);

export const TopSection = (props: TopSectionProps) => {

  const AFontSize = getFontSize(props.matchMetadata.teamAName);
  const BFontSize = getFontSize(props.matchMetadata.teamBName);

  return (
    <div className={styles.TopSectionBar}>
      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamA} truncate`} style={{ fontSize: AFontSize }}>
        <Disc color={COLORS.pieceA} letter="O" />
        <h2 className='truncate'>
          {props.matchMetadata.teamAName}
        </h2>
        <div className='flex items-center gap-2 text-[0.75em]'>
          <EloDisplay value={props.teamAStats?.glicko ?? null} />
          <RankDisplay rank={props.teamAStats?.rank} />
        </div>
      </div>

      <div className={`${styles.TopSectionTeam} ${styles.TopSectionTeamB} truncate`} style={{ fontSize: BFontSize }}>
        <Disc color={COLORS.pieceB} letter="X" />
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
