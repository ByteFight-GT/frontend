"use client";

import React from 'react';
import { Match, MatchState } from '../replay/process_replay';
import Image from 'next/image';

import './OnePlayerStats.css';
import { ClockIcon, MoveIcon } from 'lucide-react';
import { LoadingBlock } from '@/components/loading-block';

type OnePlayerStatsProps = {
  matchState: MatchState | null,
	isFirstMove: boolean, // literally only exists so that it doesnt show "JUST PLAYED" on first move
	teamName: string,
	color: 'white' | 'black',
  result: Match,
  isMyself: boolean,
};

/**
 * (for 3600 2025 game)
 * shows info about one specific player in the game
 */
export const OnePlayerStats = (props: OnePlayerStatsProps) => {
  const gameState = props.matchState?.game_state;
  if (!gameState) {
    return (
			<div className='font-mono sm:w-56 w-full'>
				<div className="border rounded-lg overflow-hidden bg-secondary border-border">
					<LoadingBlock text="Loading Match..." />
				</div>
			</div>
		)
  }

	let eggsLaid;
	let turdsLeft;
	let timeLeft;
	let movesLeft;
	if (props.color === 'white') {
		eggsLaid = gameState.a_eggs_laid;
		turdsLeft = gameState.a_turds_left;
		timeLeft = gameState.a_time_left;
		movesLeft = gameState.a_moves_left;
	} else {
		eggsLaid = gameState.b_eggs_laid;
		turdsLeft = gameState.b_turds_left;
		timeLeft = gameState.b_time_left;
		movesLeft = gameState.b_moves_left;
	}

	// gets whose turn it is to think with the currently displayed board (aka who makes next move)
	// This works as of 25 nov 2025. yeah its confusing, NOT MY FAULT IM JUST THE MESSENGER.
	const imUpNext = 
		(props.isFirstMove && props.color === 'white')
		|| (props.color === 'white' && !gameState.a_to_play) 
		|| (!props.isFirstMove && (props.color === 'black' && gameState.a_to_play));

  return (
		<div className='font-mono sm:w-56 w-full'>

			{imUpNext? 
				<h3 className="text-center text-primary font-bold">UP NEXT</h3> 
			: 
				<h3 className="text-center text-muted-foreground">JUST MOVED</h3> 
			}

			<div className={`
				border rounded-lg overflow-hidden bg-secondary
				${imUpNext? 'border-primary' : 'border-border'}
			`}>

				<h1 className={`ops-nameplate-${props.color}`}>{props.teamName}</h1>

				{props.isMyself?
					<h2 className='text-sm mt-1 text-center font-bold text-primary'>{props.color} &#x2022; You</h2>
				:
					<h2 className='text-sm mt-1 text-center text-secondary-foreground'>{props.color}</h2>
				}

				<div className='grid sm:grid-cols-1 sm:grid-rows-4 grid-cols-2 grid-rows-2 gap-4 py-4'>
					<StatDisplay label="Eggs Laid" value={eggsLaid}>
						<Image 
						src={`/game-assets/2025_3600/egg_${props.color}.png`} 
						alt="Eggs" 
						width={32} 
						height={32}
						className='ops-stat-icon'/>
					</StatDisplay>

					<StatDisplay label="Turds Left" value={turdsLeft}>
						<Image 
						src={`/game-assets/2025_3600/turd_${props.color}.png`} 
						alt="Eggs" 
						width={32} 
						height={32}
						className='ops-stat-icon'/>
					</StatDisplay>

					<StatDisplay label="Seconds Left" value={timeLeft.toFixed(2)}>
						<ClockIcon className='text-muted-foreground' />
					</StatDisplay>

					<StatDisplay label="Moves Left" value={movesLeft}>
						<MoveIcon className='text-muted-foreground' />
					</StatDisplay>
				</div>
			</div>
		</div>
  );
};

type StatDisplayProps = {
	label: string,
	value: number | string,
	children: React.ReactNode // image/icon
}
const StatDisplay = (props:  StatDisplayProps) => {
	return (
		<div className='flex flex-col items-center'>
			<div className='flex items-center gap-2 sm:text-3xl text-2xl'>
				{props.children}
				<span className='secondary-foreground'>{props.value}</span>
			</div>
			<span className='text-sm text-muted-foreground'>{props.label}</span>
		</div>
	);
}
