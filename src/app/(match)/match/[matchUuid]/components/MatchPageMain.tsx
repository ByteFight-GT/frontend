"use client";

import React from 'react';
import VerticalFadeScroll from '@/components/vertical-fade-scroll';
import { GameInfo } from './sidepanel/GameInfo';
import { GameResultPanel, MatchResultState } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { useVisualizer } from '@/gamerenderer/useVisualizer';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { GameMatchDto, LeaderboardDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';

export type MatchPageMainProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
  mapData: MapDataOptionalSpawnpts;
  teamAStats?: LeaderboardDto;
  teamBStats?: LeaderboardDto;
};

export const MatchPageMain = (props: MatchPageMainProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState({
      gamePGN: props.gamePGN,
      mapData: props.mapData,
    });
  }, [props.gamePGN, props.mapData, setVisualizerState]);

  const isMobile = useIsMobile(1024); // 1024 = tailwind lg
  const [matchResult, setMatchResult] = React.useState<MatchResultState>(null);

  const mainBgClass = matchResult === 'blue'
    ? 'MatchPageMain-bg-blue'
    : matchResult === 'green'
      ? 'MatchPageMain-bg-green'
      : 'MatchPageMain-bg-neutral';

  return (
    <div className={`MatchPageMain ${mainBgClass}`}>
      <TopSection 
      matchMetadata={props.matchMetadata} 
      teamAStats={props.teamAStats} 
      teamBStats={props.teamBStats} />

      {isMobile?
        <div className='MatchPageMobile'>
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
        <div className='MatchPageDesktop'>
          <VerticalFadeScroll fadeSize={64} className='MatchSideColumnScroller'>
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
