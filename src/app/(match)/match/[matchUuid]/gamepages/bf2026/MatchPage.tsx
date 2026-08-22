"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/competitions/bf2026';
import { MatchPageContent, MatchPageContentProps } from './components/MatchPageContent';
import { MatchPageNav } from '../../../../MatchPageNav';

export const MatchPage = (props: MatchPageContentProps) => {
  return (
    <main className="flex flex-col flex-grow lg:h-screen lg:overflow-hidden">
      <div className="hidden lg:block">
        <MatchPageNav
        competitionSlug={props.matchMetadata.competitionSlug}
        teamAUuid={props.matchMetadata.teamAUuid}
        teamBUuid={props.matchMetadata.teamBUuid} />
      </div>

      <div className="flex-grow min-h-0 flex-1">
        <VisualizerProvider>
          <MatchPageContent {...props} />
        </VisualizerProvider>
      </div>
    </main>
  );
};
