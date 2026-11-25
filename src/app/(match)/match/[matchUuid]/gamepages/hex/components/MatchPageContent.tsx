"use client";

import React from 'react';
import { VerticalFadeScroll } from '@/components';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';
import { useVisualizer, DEFAULT_BOARD_SIZE, type GameResult } from '@/gamerenderer/competitions/hex';

import { GameInfo } from './sidepanel/GameInfo';
import { GameResultPanel } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { type HexPGN, resultFromStatus } from '../util';

import styles from '../styles.module.css';


export type MatchPageContentProps = {
  gamePGN: HexPGN;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

export const MatchPageContent = (props: MatchPageContentProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState(props.gamePGN);
  }, [props.gamePGN, setVisualizerState]);

  const boardSize = props.gamePGN.board_size || DEFAULT_BOARD_SIZE;

  const isMobile = useIsMobile(768); // 768 = tailwind md

  // the game log has no result field, so the outcome comes from match metadata
  const finalResult = React.useMemo(
    () => resultFromStatus(props.matchMetadata.status),
    [props.matchMetadata.status],
  );

  // null until the viewer reaches the end of the game (or reveals it manually)
  const [matchResult, setMatchResult] = React.useState<GameResult | null>(null);

  const mainBgClass =
  matchResult === 'TEAM_A_WIN'?
    'MatchPageContent-bg-a'
  :matchResult === 'TEAM_B_WIN'?
    'MatchPageContent-bg-b'
  :
    'MatchPageContent-bg-neutral';

  const topSection = (
    <TopSection
    matchMetadata={props.matchMetadata}
    teamAStats={props.teamAStats}
    teamBStats={props.teamBStats} />
  );

  const resultPanel = (
    <GameResultPanel
    gamePGN={props.gamePGN}
    finalResult={finalResult}
    matchMetadata={props.matchMetadata}
    pgnDownloadUrl={props.pgnDownloadUrl}
    matchResult={matchResult}
    setMatchResult={setMatchResult} />
  );

  return (
    <div className={`${styles.MatchPageContent} ${styles[mainBgClass]}`}>
      {isMobile?
        <div className={styles.MatchPageMobile}>
          {topSection}
          <GameInfo />
          {/* board before the result card so it's visible without scrolling past it */}
          <GameWindow boardSize={boardSize} finalResult={finalResult} setMatchResult={setMatchResult} />
          {resultPanel}
        </div>
      :
        <div className={styles.MatchPageDesktop}>
          <VerticalFadeScroll fadeSize={64} className={styles.MatchSideColumnScroller}>
            {topSection}
            <hr />
            <GameInfo />
            {resultPanel}
          </VerticalFadeScroll>
          <GameWindow boardSize={boardSize} finalResult={finalResult} setMatchResult={setMatchResult} />
        </div>
      }
    </div>
  );
};
