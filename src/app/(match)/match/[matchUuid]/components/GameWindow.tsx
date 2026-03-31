"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/GameRenderer';

export const GameWindow = () => {
	return (
		<div className='GameWindow'>
			<GameRenderer transformComponentProps={{
        wrapperStyle: {
          flexGrow: 1,
          height: '100%',
          width: '100%', 
          border: '1px solid hsl(var(--border))',
          borderRadius: 'var(--radius)',
          backgroundImage: `url(/gamerenderer-bg.webp)`,
          backgroundSize: 'cover',
        }
      }} />
			<GameNavigator />
		</div>
	);
};
