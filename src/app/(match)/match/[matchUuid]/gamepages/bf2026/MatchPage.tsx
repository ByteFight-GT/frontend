"use client";

import React from 'react';
import { type GamePGN, VisualizerProvider } from '@/gamerenderer/competitions/bf2026';
import { MatchPageContent } from './components/MatchPageContent';
import { type CommonMatchPageProps } from '../../types';
import { buildMapInfoFromPGN } from './util';

export const MatchPage = (props: CommonMatchPageProps<GamePGN>) => {

  // need map from pgn
  const mapData = buildMapInfoFromPGN(props.gamePGN);

  return (
    <VisualizerProvider>
      <MatchPageContent {...props} mapData={mapData} />
    </VisualizerProvider>
  );
};
