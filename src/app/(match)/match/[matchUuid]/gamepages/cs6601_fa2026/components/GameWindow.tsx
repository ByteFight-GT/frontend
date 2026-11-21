"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/competitions/cs6601_fa2026';
import { type GameWinner } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from '../styles.module.css';


type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<GameWinner | null>>;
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
