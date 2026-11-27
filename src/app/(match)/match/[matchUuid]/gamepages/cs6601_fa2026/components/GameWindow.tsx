"use client";

import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/competitions/cs6601_fa2026';
import { type GameWinner } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from '../styles.module.css';


type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<GameWinner | null>>;
  /** initial zoom scale */
  initialScale?: number;
  /** extra overlays (e.g. buttons) positioned relative to the window */
  children?: React.ReactNode;
};

export const GameWindow = ({ setMatchResult, initialScale = 2, children }: GameWindowProps) => {
	return (
		<div className={styles.GameWindow}>
			<TransformWrapper
			centerOnInit
			initialScale={initialScale}
			minScale={0.1}
			maxScale={50}
			zoomAnimation={{ animationTime: 200, animationType: 'easeOut' }}
			doubleClick={{ disabled: true }}
			wheel={{ step: 0.005 }}>
				<TransformComponent
				wrapperStyle={{ width: '100%', height: '100%' }}
				contentStyle={{ padding: 200 }}>
					<GameRenderer />
				</TransformComponent>
			</TransformWrapper>

			<GameNavigator setMatchResult={setMatchResult} />
			
			{children}
		</div>
	);
};
