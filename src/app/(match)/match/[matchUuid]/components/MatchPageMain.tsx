"use client";

import React from 'react';
import '../page.css';
import './sidepanel/sidepanel.css';

import VerticalFadeScroll from '@/components/vertical-fade-scroll';
import { GameInfo } from './sidepanel/GameInfo';
import { GameResultPanel } from './sidepanel/ResultBar';
import { GameWindow } from './GameWindow';
import { TopSection } from './TopSection';
import { useVisualizer } from '@/gamerenderer/useVisualizer';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { GameMatchDto } from '@/api/model';
import { useIsMobile } from '@/hooks/use-mobile';

type MatchPageMainProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  mapData: MapDataOptionalSpawnpts;
};

export const MatchPageMain = (props: MatchPageMainProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState({
      gamePGN: props.gamePGN,
      mapData: props.mapData,
    });
  }, [props.gamePGN, props.mapData, setVisualizerState]);

  const isMobile = useIsMobile({breakpoint: 1024}); // 1024 = tailwind lg

  return (
    <div className='MatchPageMain'>
      <TopSection matchMetadata={props.matchMetadata} />

      {isMobile?
        <div className='MatchPageMobile'>
          <GameInfo />
          <GameWindow />
          <GameResultPanel gamePGN={props.gamePGN} matchMetadata={props.matchMetadata} />
        </div>
      :
        <div className='MatchPageDesktop'>
          <VerticalFadeScroll fadeSize={64} className='MatchSideColumnScroller'>
            <GameInfo />
            <GameResultPanel gamePGN={props.gamePGN} matchMetadata={props.matchMetadata} />
          </VerticalFadeScroll>
          <GameWindow />
        </div>        
      }

    </div>
  );
};
