"use client";

import React from 'react';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { VerticalFadeScroll } from '@/components';
import { useVisualizer, type GamePGN, type MapDataOptionalSpawnpts } from '@/gamerenderer/competitions/bf2026';
import { useIsMobile } from '@/hooks/use-mobile';

import { GameInfo } from './sidepanel/GameInfo';
import { GameResultPanel, type MatchResultState } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';

import styles from '../styles.module.css';

export type MatchPageContentProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  mapData: MapDataOptionalSpawnpts;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

export const MatchPageContent = (props: MatchPageContentProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState({
      gamePGN: props.gamePGN,
      mapData: props.mapData,
    });
  }, [props.gamePGN, props.mapData, setVisualizerState]);

  const isMobile = useIsMobile(1024); // 1024 = tailwind lg
  const [matchResult, setMatchResult] = React.useState<MatchResultState>(null);

  const mainBgClass = matchResult === 'blue'?
    'MatchPageContent-bg-blue'
  : matchResult === 'green'?
    'MatchPageContent-bg-green'
  :
    'MatchPageContent-bg-neutral';

  return (
    <div className={`${styles.MatchPageContent} ${styles[mainBgClass]}`}>
      <TopSection 
      matchMetadata={props.matchMetadata} 
      teamAStats={props.teamAStats} 
      teamBStats={props.teamBStats} />

      {isMobile?
        <div className={styles.MatchPageMobile}>
          <GameInfo />
          <GameWindow setMatchResult={setMatchResult} />
          <GameResultPanel 
          gamePGN={props.gamePGN} 
          matchMetadata={props.matchMetadata}
            pgnDownloadUrl={props.pgnDownloadUrl}
          matchResult={matchResult}
          setMatchResult={setMatchResult} />
        </div>
      :
        <div className={styles.MatchPageDesktop}>
          <VerticalFadeScroll fadeSize={64} className={styles.MatchSideColumnScroller}>
            <GameInfo />
            <GameResultPanel
            gamePGN={props.gamePGN}
            matchMetadata={props.matchMetadata}
              pgnDownloadUrl={props.pgnDownloadUrl}
            matchResult={matchResult}
            setMatchResult={setMatchResult} />
          </VerticalFadeScroll>
          <GameWindow setMatchResult={setMatchResult} />
        </div>        
      }

    </div>
  );
};
