"use client";

import React from 'react';
import Image from 'next/image';
import { useVisualizer } from '@/gamerenderer/competitions/cs3600_sp2026';
import { GamePGN, GameFrame } from '@/gamerenderer/competitions/cs3600_sp2026';
import { FilledBar, FilledBarDoubleSide } from '@/components';

import styles from './sidepanel.module.css';


const FALLBACK_MAX_TIME_PER_BOT = 240; // seconds, used if we cant get a max time from the PGN for some reason

export const GameInfo = () => {

	const {subscribeToGameOrFrameChanges} = useVisualizer();
	
	// state to show, received from visualizer subscription
	const [currGameFrame, setCurrGameFrame] = React.useState<GameFrame | null>(null);
	 
	// these static datas are set once on first update
	const [maxTimePerBot, setMaxTimePerBot] = React.useState<number | null>(null);

	React.useEffect(() => {
		return subscribeToGameOrFrameChanges(
			(entirePGN: GamePGN | null, _currGameFrame: GameFrame | null) => {

				// setting the one-off data
				setMaxTimePerBot(prev => {
					if (prev !== null) return prev;
					return entirePGN?.a_time_left[0] ?? FALLBACK_MAX_TIME_PER_BOT;
				});

				setCurrGameFrame(_currGameFrame);
			}
		);
	}, [subscribeToGameOrFrameChanges]);

	const totalPoints = (currGameFrame?.aPoints ?? 0) + (currGameFrame?.bPoints ?? 0);
	const aPointsShare = totalPoints > 0 ? (currGameFrame?.aPoints ?? 0) / totalPoints : 0;
	const bPointsShare = totalPoints > 0 ? (currGameFrame?.bPoints ?? 0) / totalPoints : 0;

	return (
		<div className='flex flex-col gap-4'>

			<div className='flex flex-col items-center gap-2'>
				<div className={styles['game-info-row']}>
					<div>{currGameFrame?.aPoints ?? '-'}</div>
					<Image unoptimized src="/comps/bf2026/cs3600_sp2026/territory.png" alt="territory" width={64} height={64} />
					<div>{currGameFrame?.bPoints ?? '-'}</div>
				</div>

				<FilledBarDoubleSide
				leftFilledProportion={aPointsShare}
				rightFilledProportion={bPointsShare}
				leftBackground='hsl(var(--team-a-color))'
				rightBackground='hsl(var(--team-b-color))'
				background='hsl(var(--muted))' />

				<span className='text-xs text-muted-foreground'>POINTS</span>
			</div>

			<div className='flex flex-col items-center'>
				<div className={styles['game-info-row']}>
					<div>
						{currGameFrame?.aTimeLeft?.toFixed(2) ?? '-'}
						<FilledBar
						// hack to make it right-to-left
						className='bg-[hsl(var(--team-a-color))]'
						background='hsl(var(--muted))'
						filledProportion={
							1 - ((currGameFrame?.aTimeLeft != null && maxTimePerBot)? currGameFrame.aTimeLeft / maxTimePerBot : 0)
						} />
					</div>

					<Image unoptimized src="/comps/bf2026/cs3600_sp2026/time.png" alt="time" width={64} height={64} />

					<div>
						{currGameFrame?.bTimeLeft?.toFixed(2) ?? '-'}
						<FilledBar
						background='hsl(var(--team-b-color))'
						filledProportion={
							(currGameFrame?.bTimeLeft != null && maxTimePerBot)? currGameFrame.bTimeLeft / maxTimePerBot : 0
						} />
					</div>
				</div>
				<span className='text-xs text-muted-foreground'>TIME</span>
			</div>

		</div>
	);
};

