"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/competitions/connect4';
import { MatchPageContent } from './components/MatchPageContent';
import { type CommonMatchPageProps } from '../../types';
import { type Connect4PGN } from './util';


// this only exists so we can wrap in VisualizerProvider lol
export const MatchPage = (props: CommonMatchPageProps<Connect4PGN>) => {
  return (
    <VisualizerProvider>
      <MatchPageContent {...props} />
    </VisualizerProvider>
  );
};
