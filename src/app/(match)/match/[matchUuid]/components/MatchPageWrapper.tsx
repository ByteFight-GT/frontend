"use client";

import React from 'react';
import { VisualizerProvider } from '@/gamerenderer/useVisualizer';
import { MatchPageMain, MatchPageMainProps } from './MatchPageMain';
import { SideNav } from '../../../SideNav';

// this only exists so we can wrap in VisualizerProvider lol
export const MatchPageWrapper = (props: MatchPageMainProps) => {
  return (
    <main className="flex min-h-0 flex-grow flex-col lg:h-screen lg:flex-row lg:gap-2 lg:overflow-hidden">
      <div className="hidden lg:block">
        <SideNav />
      </div>

      <div className="flex min-w-0 flex-1">
        <VisualizerProvider>
          <MatchPageMain {...props} />
        </VisualizerProvider>
      </div>
    </main>
  );
};
