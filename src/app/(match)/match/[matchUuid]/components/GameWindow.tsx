"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer-cs3600/GameRenderer';
import { GameResult } from '@/gamerenderer-cs3600/types';

type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<GameResult | null>>;
};

export const GameWindow = ({ setMatchResult }: GameWindowProps) => {
	return (
		<div className='GameWindow'>
			<GameRenderer wrapperProps={{
				className: 'w-full md:h-full flex justify-center'
			}} />
      <GameNavigator setMatchResult={setMatchResult} />
		</div>
	);
};
