"use client";

import React from 'react';
import { VerticalFadeScroll } from '@/components';
import { GameInfo } from './sidepanel/GameInfo';
import { CommentaryPanel } from './sidepanel/ErrorLogPanel';
import { GameResultPanel } from './sidepanel/ResultBar';
import { DisplayOptionsCard } from './sidepanel/DisplayOptionsCard';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { useVisualizer } from '@/gamerenderer/competitions/cs6601_fa2026';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';
import { type GamePGN, type GameWinner } from '@/gamerenderer/competitions/cs6601_fa2026';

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

  const isMobile = useIsMobile(768); // 768 = tailwind md
  const [matchResult, setMatchResult] = React.useState<GameWinner | null>(null);

  const mainBgClass = 
  matchResult === 'BLACK_WIN'? 
    'MatchPageContent-bg-a'
  :matchResult === 'WHITE_WIN'?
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
          <DisplayOptionsCard />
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
            
            <DisplayOptionsCard />
            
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

