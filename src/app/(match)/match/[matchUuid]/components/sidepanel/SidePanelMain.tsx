"use client";

import React from 'react';
import './sidepanel.css';

import { GameInfo } from './GameInfo';
import VerticalFadeScroll from '@/components/vertical-fade-scroll';

export const SidePanelMain = () => {

  return (
    <VerticalFadeScroll fadeSize={64} className='SidePanelMain'>
      <GameInfo />
    </VerticalFadeScroll>
  );
};
