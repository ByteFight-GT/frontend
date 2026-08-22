"use client";

import React from 'react';

import { VerticalFadeScroll } from '@/components';

import { GameInfo } from './GameInfo';


export const SidePanelMain = () => {

  return (
    <VerticalFadeScroll fadeSize={32} className='SidePanelMain'>
      <GameInfo />
    </VerticalFadeScroll>
  );
};
