"use client";

import React from 'react';

import { VerticalFadeScroll } from '@/components';

import { GameInfo } from './GameInfo';
import styles from './sidepanel.module.css';


export const SidePanelMain = () => {

  return (
    <VerticalFadeScroll fadeSize={32} className={styles.SidePanelMain}>
      <GameInfo />
    </VerticalFadeScroll>
  );
};
