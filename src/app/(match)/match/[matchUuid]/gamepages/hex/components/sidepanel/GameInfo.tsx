"use client";

import React from 'react';
import { ClockIcon } from 'lucide-react';
import { FilledBar } from '@/components';
import { useVisualizer, cellName, type GameFrame, type GamePGN } from '@/gamerenderer/competitions/hex';
import { timeBudget } from '../../util';

import styles from './sidepanel.module.css';


export const GameInfo = () => {

	const { subscribeToGameOrFrameChanges } = useVisualizer();

	const [currFrameIdx, setCurrFrameIdx] = React.useState(0);
	const [currGameFrame, setCurrGameFrame] = React.useState<GameFrame | null>(null);
	const [times, setTimes] = React.useState<[number | null, number | null]>([null, null]);

	const [maxTimePerBot, setMaxTimePerBot] = React.useState<number | null>(null);

	React.useEffect(() => {
		return subscribeToGameOrFrameChanges(
			(entirePGN: GamePGN | null, gameFrame: GameFrame | null, frameIdx: number) => {
				// Derive the budget only once the pgn actually holds a game. The first
				// notification arrives with the empty default pgn (this child's effect
				// runs before the parent's setVisualizerState), and latching the
				// fallback there would scale both bars against the wrong budget for
				// the rest of the session.
				setMaxTimePerBot(prev => entirePGN?.moves?.length ? timeBudget(entirePGN) : prev);
				setCurrGameFrame(gameFrame);
				setCurrFrameIdx(frameIdx);
				// clocks come off the frame - the pgn arrays are offset by one now
				// that the renderer prepends an empty board as frame 0
				setTimes([
					gameFrame?.a_time_left ?? null,
					gameFrame?.b_time_left ?? null,
				]);
			}
		);
	}, [subscribeToGameOrFrameChanges]);

	const [aTimeLeft, bTimeLeft] = times;

	// the move that produced the frame being viewed
	const lastMove = currGameFrame?.last_move;
	const lastMover = currGameFrame?.last_move_player === 'r' ? 'Red' : 'Blue';
	const lastMoveLabel = !lastMove
		? '-'
		: currGameFrame?.last_move_was_swap
			? `${lastMover} swapped (now ${cellName(lastMove)})`
			: `${lastMover} played ${cellName(lastMove)}`;

	return (
		<div className='flex flex-col gap-4'>

			<div className='flex flex-col items-center'>
				<div className={styles['game-info-row']}>
					<div>
						{aTimeLeft?.toFixed(2) ?? '-'}
						<FilledBar
						// hack to make it right-to-left
						className='bg-[hsl(var(--team-a-color))]'
						background='hsl(var(--muted))'
						filledProportion={
							(aTimeLeft != null && maxTimePerBot)? 1 - aTimeLeft / maxTimePerBot : 0
						} />
					</div>

					<ClockIcon className='flex-shrink-0 w-[1em] h-[1em]' />

					<div>
						{bTimeLeft?.toFixed(2) ?? '-'}
						<FilledBar
						background='hsl(var(--team-b-color))'
						filledProportion={
							(bTimeLeft != null && maxTimePerBot)? bTimeLeft / maxTimePerBot : 1
						} />
					</div>
				</div>
				<span className='text-xs text-muted-foreground'>TIME</span>
			</div>

			<div className='flex flex-col items-center'>
				<span className='text-sm text-secondary-foreground'>
					{currFrameIdx === 0 && !lastMove? 'start' : lastMoveLabel}
				</span>
				<span className='text-xs text-muted-foreground'>LAST MOVE</span>
			</div>

		</div>
	);
};
