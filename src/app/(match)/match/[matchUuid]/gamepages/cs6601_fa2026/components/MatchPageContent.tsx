"use client";

import React from 'react';
import { PanelBottomCloseIcon, PanelBottomOpenIcon, PanelRightCloseIcon, PanelRightOpenIcon } from 'lucide-react';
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
import { Button } from '@/components';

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

  const isMobile = useIsMobile(1024); // 1024 = tailwind lg
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [matchResult, setMatchResult] = React.useState<GameWinner | null>(null);

  const mainBgClass = 
  matchResult === 'BLACK_WIN'? 
    'MatchPageContent-bg-a'
  :matchResult === 'WHITE_WIN'?
    'MatchPageContent-bg-b'
  : 
    'MatchPageContent-bg-neutral';

  const sidebar = (
    <div className={styles.MatchSideColumnScroller}>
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
      
    </div>
  );

  return (
    <div className={`${styles.MatchPageContent} ${styles[mainBgClass]}`}>
      {isMobile?
        <div className={`${styles.MatchPageMobile} ${sidebarOpen? '' : styles.SidebarCollapsed}`}>
          <GameWindow setMatchResult={setMatchResult} initialScale={1}>
            <Button
            variant="secondary"
            size="icon"
            className={styles.SidebarToggle}
            tooltip={sidebarOpen? 'Collapse panel' : 'Expand panel'}
            aria-label={sidebarOpen? 'Collapse panel' : 'Expand panel'}
            onClick={() => setSidebarOpen(o => !o)}>
              {sidebarOpen? <PanelBottomCloseIcon /> : <PanelBottomOpenIcon />}
            </Button>
          </GameWindow>
          {sidebar}
        </div>
      :
        <div className={`${styles.MatchPageDesktop} ${sidebarOpen? '' : styles.SidebarCollapsed}`}>
          <GameWindow setMatchResult={setMatchResult}>
            <Button
            variant="secondary"
            size="icon"
            className={styles.SidebarToggle}
            tooltip={sidebarOpen? 'Collapse sidebar' : 'Expand sidebar'}
            aria-label={sidebarOpen? 'Collapse sidebar' : 'Expand sidebar'}
            onClick={() => setSidebarOpen(o => !o)}>
              {sidebarOpen? <PanelRightCloseIcon /> : <PanelRightOpenIcon />}
            </Button>
          </GameWindow>
          {sidebar}
        </div>        
      }
    </div>
  );
};

