"use client";

import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { GameNavigator } from './GameNavigator';
import { GameRenderer } from '@/gamerenderer/competitions/cs6601_fa2026';
import { type GameWinner } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from '../styles.module.css';


type GameWindowProps = {
  setMatchResult: React.Dispatch<React.SetStateAction<GameWinner | null>>;
  /** desktop: wrap the renderer in a zoom/pan/pinch viewport */
  pannable?: boolean;
};

export const GameWindow = ({ setMatchResult, pannable }: GameWindowProps) => {
	return (
		<div className={styles.GameWindow}>
			{pannable?
				<div className={styles.GameViewport}>
					<TransformWrapper
					centerOnInit
					initialScale={2}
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
				</div>
			:
				<GameRenderer wrapperProps={{
					className: 'w-full md:h-full flex justify-center'
				}} />
			}
      <GameNavigator setMatchResult={setMatchResult} />
		</div>
	);
};
