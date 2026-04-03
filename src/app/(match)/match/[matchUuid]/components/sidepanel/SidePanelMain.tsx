"use client";

import React from 'react';

import { GameInfo } from './GameInfo';
import VerticalFadeScroll from '@/components/vertical-fade-scroll';

export const SidePanelMain = () => {

  return (
    <VerticalFadeScroll fadeSize={32} className='SidePanelMain'>
      <GameInfo />
    </VerticalFadeScroll>
  );
};
