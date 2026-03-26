"use client";

import React from 'react';
import { SidePanelMain } from './SidePanelMain';
import { GameWindow } from './GameWindow';
import { useVisualizer } from '@/gamerenderer/useVisualizer';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';

type MatchPageWrapperProps = {
  gamePGN: GamePGN;
  mapData: MapDataOptionalSpawnpts;
  teamBlueName: string; // team A / 1
  teamBlueUuid: string;
  teamGreenName: string; // team B / 2
  teamGreenUuid: string;
};

export const MatchPageWrapper = (props: MatchPageWrapperProps) => {

  const { setVisualizerState } = useVisualizer();

  React.useEffect(() => {
    setVisualizerState({
      gamePGN: props.gamePGN,
      mapData: props.mapData,
    });
  }, [props.gamePGN, props.mapData, setVisualizerState]);

  return (
    <div className='MatchPageWrapper'>
      <GameWindow />
      <SidePanelMain 
      teamBlueName={props.teamBlueName} 
      teamBlueUuid={props.teamBlueUuid}
      teamGreenName={props.teamGreenName} 
      teamGreenUuid={props.teamGreenUuid} />
    </div>
  );
};
