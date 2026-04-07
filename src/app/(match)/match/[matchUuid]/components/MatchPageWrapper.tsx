"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/useVisualizer';
import { MatchPageMain, MatchPageMainProps } from './MatchPageMain';
import { MatchPageNav } from '../../../MatchPageNav';

// this only exists so we can wrap in VisualizerProvider lol
export const MatchPageWrapper = (props: MatchPageMainProps) => {
  return (
    <main className="flex-grow md:flex md:flex-col md:h-screen md:overflow-hidden">
      <MatchPageNav
      competitionSlug={props.matchMetadata.competitionSlug}
      teamAUuid={props.matchMetadata.teamAUuid}
      teamBUuid={props.matchMetadata.teamBUuid} />

      <div className="flex-grow min-h-0 flex-1">
        <VisualizerProvider>
          <MatchPageMain {...props} />
        </VisualizerProvider>
      </div>
    </main>
  );
};
