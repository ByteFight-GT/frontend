"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/competitions/cs3600_sp2026';
import { MatchPageContent, MatchPageContentProps } from './components/MatchPageContent';


// this only exists so we can wrap in VisualizerProvider lol
export const MatchPage = (props: MatchPageContentProps) => {
  return (
    <VisualizerProvider>
      <MatchPageContent {...props} />
    </VisualizerProvider>
  );
};
