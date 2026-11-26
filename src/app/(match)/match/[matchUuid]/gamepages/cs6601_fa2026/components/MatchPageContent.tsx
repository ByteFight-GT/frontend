"use client";

import React from 'react';
import { PanelRightClose, PanelRightOpen } from 'lucide-react';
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

  const isMobile = useIsMobile(768); // 768 = tailwind md
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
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
        <div className={`${styles.MatchPageDesktop} ${sidebarOpen? '' : styles.SidebarCollapsed}`}>
          <div className={styles.GameWindowWrapper}>
            <GameWindow setMatchResult={setMatchResult} pannable />
            <Button
            variant="secondary"
            size="icon"
            className={styles.SidebarToggle}
            tooltip={sidebarOpen? 'Collapse sidebar' : 'Expand sidebar'}
            aria-label={sidebarOpen? 'Collapse sidebar' : 'Expand sidebar'}
            onClick={() => setSidebarOpen(o => !o)}>
              {sidebarOpen? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
            </Button>
          </div>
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
        </div>        
      }
    </div>
  );
};

