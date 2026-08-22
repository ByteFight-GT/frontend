"use client";

import React from 'react';
import { VerticalFadeScroll } from '@/components';
import { GameInfo } from './sidepanel/GameInfo';
import { CommentaryPanel } from './sidepanel/ErrorLogPanel';
import { GameResultPanel } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { useVisualizer } from '@/gamerenderer/competitions/cs3600_sp2026';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';
import { GamePGN, GameResult } from '@/gamerenderer/competitions/cs3600_sp2026';

import styles from '../styles.module.css';

export type MatchPageContentProps = {
  gamePGN: GamePGN;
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

  const isMobile = useIsMobile(768); // 768 = tailwind sm
  const [matchResult, setMatchResult] = React.useState<GameResult | null>(null);

  const mainBgClass = 
  matchResult === GameResult.TEAM_A_WIN? 
    'MatchPageContent-bg-a'
  :matchResult === GameResult.TEAM_B_WIN?
    'MatchPageContent-bg-b'
  : 
    'MatchPageContent-bg-neutral';

  return (
    <div className={`${styles.MatchPageContent} ${styles[mainBgClass]}`}>
      {isMobile?
        <div className={styles.MatchPageMobile}>
          <TopSection 
          matchMetadata={props.matchMetadata} 
          teamAStats={props.teamAStats} 
          teamBStats={props.teamBStats} />
          <GameInfo />
          <GameWindow setMatchResult={setMatchResult} />
          <GameResultPanel 
          gamePGN={props.gamePGN} 
          matchMetadata={props.matchMetadata}
          pgnDownloadUrl={props.pgnDownloadUrl}
          matchResult={matchResult}
          setMatchResult={setMatchResult} />
          <CommentaryPanel gamePGN={props.gamePGN} />
        </div>
      :
        <div className={styles.MatchPageDesktop}>
          <VerticalFadeScroll fadeSize={64} className={styles.MatchSideColumnScroller}>
            <TopSection 
            matchMetadata={props.matchMetadata} 
            teamAStats={props.teamAStats} 
            teamBStats={props.teamBStats} />

            <hr />

            <GameInfo />
            <GameResultPanel
            gamePGN={props.gamePGN}
            matchMetadata={props.matchMetadata}
            pgnDownloadUrl={props.pgnDownloadUrl}
            matchResult={matchResult}
            setMatchResult={setMatchResult} />
            <CommentaryPanel gamePGN={props.gamePGN} />
            
          </VerticalFadeScroll>
          <GameWindow setMatchResult={setMatchResult} />
        </div>        
      }
    </div>
  );
};

