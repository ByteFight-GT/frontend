"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/useVisualizer';
import { MatchPageMain, MatchPageMainProps } from './MatchPageMain';

// this only exists so we can wrap in VisualizerProvider lol
export const MatchPageMainWithProvider = (props: MatchPageMainProps) => {
  return (
    <VisualizerProvider>
      <MatchPageMain {...props} />
    </VisualizerProvider>
  );
};
