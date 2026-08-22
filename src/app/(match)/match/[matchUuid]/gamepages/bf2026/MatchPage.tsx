"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/competitions/bf2026';
import { MatchPageContent, MatchPageContentProps } from './components/MatchPageContent';

export const MatchPage = (props: MatchPageContentProps) => {
  return (
    <VisualizerProvider>
      <MatchPageContent {...props} />
    </VisualizerProvider>
  );
};
