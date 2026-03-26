"use client";

import React from 'react';
import { GameRenderer } from '@/gamerenderer/GameRenderer'; 

export const GameWindow = () => {
	return (
		<div className='GameWindow-container'>
			<GameRenderer />
		</div>
	);
};
