"use client";

import React from 'react';
import Image from 'next/image';
import { useVisualizer } from '@/gamerenderer/competitions/cs6601_fa2026';
import { type GamePGN, type GameFrame } from '@/gamerenderer/competitions/cs6601_fa2026';
import { FilledBar } from '@/components';

import styles from './sidepanel.module.css';


const FALLBACK_MAX_TIME_PER_BOT = 180; // seconds, used if we cant get a max time from the PGN for some reason

// team A = black (left), team B = white (right)
export const GameInfo = () => {

	const {subscribeToGameOrFrameChanges} = useVisualizer();

	// state to show, received from visualizer subscription
	const [currGameFrame, setCurrGameFrame] = React.useState<GameFrame | null>(null);
	const [maxTimePerBot, setMaxTimePerBot] = React.useState<number>(FALLBACK_MAX_TIME_PER_BOT);

	React.useEffect(() => {
		return subscribeToGameOrFrameChanges(
			(entirePGN: GamePGN, _currGameFrame: GameFrame) => {
				// frame 0 has the full time budget; recomputed per update since the PGN can change
				setMaxTimePerBot(entirePGN.black_time_left[0] || FALLBACK_MAX_TIME_PER_BOT);
				setCurrGameFrame(_currGameFrame);
			}
		);
	}, [subscribeToGameOrFrameChanges]);

	const blackTime = currGameFrame?.blackTimeLeft;
	const whiteTime = currGameFrame?.whiteTimeLeft;

	return (
		<div className='flex flex-col gap-4'>

			<div className='flex flex-col items-center'>
				<div className={styles['game-info-row']}>
					<div>
						{blackTime?.toFixed(2) ?? '-'}
						<FilledBar
						// hack to make it right-to-left
						className='bg-[hsl(var(--team-a-color))]'
						background='hsl(var(--muted))'
						filledProportion={1 - (blackTime != null ? blackTime / maxTimePerBot : 0)} />
					</div>

					<Image unoptimized src="/comps/cs6601_fa2026/time.png" alt="time" width={64} height={64} />

					<div>
						{whiteTime?.toFixed(2) ?? '-'}
						<FilledBar
						background='hsl(var(--team-b-color))'
						filledProportion={whiteTime != null ? whiteTime / maxTimePerBot : 0} />
					</div>
				</div>
				<span className='text-xs text-muted-foreground'>TIME</span>
			</div>

			<div className='flex flex-col items-center'>
				<div className={styles['game-info-row']}>
					<div>{currGameFrame?.blackStoneCount ?? '-'}</div>
					<Image unoptimized src="/comps/cs6601_fa2026/stone.png" alt="stones" width={64} height={64} />
					<div>{currGameFrame?.whiteStoneCount ?? '-'}</div>
				</div>
				<span className='text-xs text-muted-foreground'>STONES</span>
			</div>

		</div>
	);
};
