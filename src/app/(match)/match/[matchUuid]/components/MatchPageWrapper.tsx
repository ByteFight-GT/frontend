"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/useVisualizer';
import { MatchPageMain, MatchPageMainProps } from './MatchPageMain';
import { MatchPageNav } from '../../../MatchPageNav';

// this only exists so we can wrap in VisualizerProvider lol
export const MatchPageWrapper = (props: MatchPageMainProps) => {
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
          <MatchPageMain {...props} />
        </VisualizerProvider>
      </div>
    </main>
  );
};
