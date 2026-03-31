"use client";

import React from 'react';
import { GameMatchDto } from '@/api/model';
import { VisualizerProvider } from '@/gamerenderer/useVisualizer';
import { GamePGN, MapDataOptionalSpawnpts } from '@/gamerenderer/types';
import { MatchPageMain } from './MatchPageMain';

type MatchPageMainWithProviderProps = {
  gamePGN: GamePGN;
  matchMetadata: GameMatchDto;
  mapData: MapDataOptionalSpawnpts;
};

export const MatchPageMainWithProvider = (props: MatchPageMainWithProviderProps) => {
  return (
    <VisualizerProvider>
      <MatchPageMain {...props} />
    </VisualizerProvider>
  );
};
