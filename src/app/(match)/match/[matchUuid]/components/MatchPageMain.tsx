"use client";

import React from 'react';
import { SidePanelMain } from './sidepanel/SidePanelMain';
import { GameWindow } from './GameWindow';
import { useVisualizer } from '@/gamerenderer/useVisualizer';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { GameMatchDto } from '@/api/model';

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

  return (
    <div className='MatchPageMain'>
      <GameWindow />
      <SidePanelMain gamePGN={props.gamePGN} matchMetadata={props.matchMetadata} />
    </div>
  );
};
