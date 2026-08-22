"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/competitions/cs3600_sp2026';
import { GameResult } from '@/gamerenderer/competitions/cs3600_sp2026';

import styles from '../styles.module.css';


type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<GameResult | null>>;
};

export const GameWindow = ({ setMatchResult }: GameWindowProps) => {
	return (
		<div className={styles.GameWindow}>
			<GameRenderer wrapperProps={{
				className: 'w-full md:h-full flex justify-center'
			}} />
      <GameNavigator setMatchResult={setMatchResult} />
		</div>
	);
};
