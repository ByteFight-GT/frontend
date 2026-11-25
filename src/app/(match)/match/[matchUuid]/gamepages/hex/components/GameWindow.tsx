"use client";

import React from 'react';
import { GameRenderer, boardAspectRatio, type GameResult } from '@/gamerenderer/competitions/hex';
import { GameNavigator } from './GameNavigator';

import styles from '../styles.module.css';


type GameWindowProps = {
  /** n for the n x n board, from the game log */
  boardSize: number;
  finalResult: GameResult;
  setMatchResult: React.Dispatch<React.SetStateAction<GameResult | null>>;
};

export const GameWindow = ({ boardSize, finalResult, setMatchResult }: GameWindowProps) => {
	return (
		<div className={styles.GameWindow}>
			{/* flex-1 + min-h-0 so the board takes the space the navigator leaves
			    (h-full would claim the whole column and clip under the navigator).
			    The canvases are taken out of flow (the renderer's wrapper is
			    position:relative) so their intrinsic size can't inflate the
			    row and push the navigator; object-fit then scales the board to
			    fill whatever space is actually left, centered. */}
			<GameRenderer
			wrapperProps={{
				// md:flex-1 fills the leftover column height on desktop; on mobile
				// there's no height to fill, so aspect-ratio gives the out-of-flow
				// canvases something to be sized against instead of collapsing to 0
				className: 'w-full min-h-0 md:flex-1',
				style: { overflow: 'hidden', aspectRatio: boardAspectRatio(boardSize) }
			}}
			canvasProps={{
				style: {
					position: 'absolute',
					inset: 0,
					width: '100%',
					height: '100%',
					objectFit: 'contain',
				}
			}} />
			<GameNavigator finalResult={finalResult} setMatchResult={setMatchResult} />
		</div>
	);
};
