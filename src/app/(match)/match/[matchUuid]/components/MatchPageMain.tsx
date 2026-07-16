"use client";

import React from 'react';
import { VerticalFadeScroll } from '@/components';
import { GameInfo } from './sidepanel/GameInfo';
import { CommentaryPanel } from './sidepanel/ErrorLogPanel';
import { GameResultPanel } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { useVisualizer } from '@/gamerenderer-cs3600/useVisualizer';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';
import { GamePGN, GameResult } from '@/gamerenderer-cs3600/types';

export type MatchPageMainProps = {
  /** CS3600 GamePGN, or bf2026 match JSON when competition uses that renderer */
  gamePGN: GamePGN | Record<string, unknown>;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

export const MatchPageMain = (props: MatchPageMainProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState(props.gamePGN as GamePGN);
  }, [props.gamePGN, setVisualizerState]);

  const isMobile = useIsMobile(768); // 768 = tailwind sm
  const [matchResult, setMatchResult] = React.useState<GameResult | null>(null);

  const mainBgClass = 
  matchResult === GameResult.TEAM_A_WIN? 
    'MatchPageMain-bg-a'
  :matchResult === GameResult.TEAM_B_WIN?
    'MatchPageMain-bg-b'
  : 
    'MatchPageMain-bg-neutral';

  return (
    <div className={`MatchPageMain ${mainBgClass}`}>
      {isMobile?
        <div className='MatchPageMobile'>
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
        <div className='MatchPageDesktop'>
          <VerticalFadeScroll fadeSize={64} className='MatchSideColumnScroller'>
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

