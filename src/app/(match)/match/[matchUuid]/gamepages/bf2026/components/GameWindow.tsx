"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/competitions/bf2026';
import { MatchResultState } from './sidepanel/ResultBar';

type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<MatchResultState>>;
};

export const GameWindow = ({ setMatchResult }: GameWindowProps) => {
	return (
		<div className='GameWindow'>
			<GameRenderer 
      transformComponentProps={{
        wrapperStyle: {
          flexGrow: 1,
          height: '100%',
          width: '100%', 
          border: '1px solid hsl(var(--border))',
          backgroundImage: `url(/gamerenderer-bg.webp)`,
          backgroundSize: 'cover',
        },
        contentStyle: {
          padding: "20rem"
        },
      }} />
      <GameNavigator setMatchResult={setMatchResult} />
		</div>
	);
};
