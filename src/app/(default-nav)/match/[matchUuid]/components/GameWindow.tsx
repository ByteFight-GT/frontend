"use client";

import React from 'react';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/GameRenderer';

export const GameWindow = () => {
	return (
		<div className='GameWindow-container'>
			<GameRenderer />
			<GameNavigator />
		</div>
	);
};
