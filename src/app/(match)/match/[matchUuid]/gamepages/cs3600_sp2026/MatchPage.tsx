"use client";

import React from 'react';
import { type GamePGN, VisualizerProvider } from '@/gamerenderer/competitions/cs3600_sp2026';
import { MatchPageContent } from './components/MatchPageContent';
import { type CommonMatchPageProps } from '../../types';


// this only exists so we can wrap in VisualizerProvider lol
export const MatchPage = (props: CommonMatchPageProps<GamePGN>) => {
  return (
    <VisualizerProvider>
      <MatchPageContent {...props} />
    </VisualizerProvider>
  );
};
