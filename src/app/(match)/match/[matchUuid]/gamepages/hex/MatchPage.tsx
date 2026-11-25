"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/competitions/hex';
import { MatchPageContent } from './components/MatchPageContent';
import { type CommonMatchPageProps } from '../../types';
import { type HexPGN } from './util';


// this only exists so we can wrap in VisualizerProvider lol
export const MatchPage = (props: CommonMatchPageProps<HexPGN>) => {
  return (
    <VisualizerProvider>
      <MatchPageContent {...props} />
    </VisualizerProvider>
  );
};
