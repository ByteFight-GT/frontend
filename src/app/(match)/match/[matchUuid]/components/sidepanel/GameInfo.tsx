"use client";

import React from 'react';
import Image from 'next/image';
import { useVisualizer } from '@/gamerenderer/useVisualizer';
import { GamePGN, GameTurn } from '@/gamerenderer/types';
import { GameInfoRow } from './GameInfoRow';
import { PreviousActionCard } from './PreviousActionCard';
import { FilledBarDoubleSide } from '@/components/FilledBar';

const FALLBACK_MAX_TIME_PER_BOT = 180; // seconds, used if we cant get a max time from the PGN for some reason

// no hill control data in gamePGN so just calc manually like this.
// no other way to get max stamina changes, so this should be correct.
// dirty ahh way but finals is tmrw so its not like ts needs to be 
// maintained any further so ig its fine like this.
// Forgive me preditent Donald trunp for I have sinned
const MAX_STAMINA_GAIN_PER_HILL = 40;
const MAX_STAMINA_BASE = 100;

type GameInfoVisibleState = {
	p1_stamina: number | null;
	p2_stamina: number | null;
	p1_max_stamina: number | null;
	p2_max_stamina: number | null;
	p1_hills_controlled: number | null;
	p2_hills_controlled: number | null;
	p1_territory: number | null;
	p2_territory: number | null;
	p1_time_left: number | null;
	p2_time_left: number | null;
}

export const GameInfo = () => {

	const {subscribeToGameOrFrameChanges} = useVisualizer();
	
	// state to show, received from visualizer subscription
	const [renderedState, setRenderedState] = React.useState<GameInfoVisibleState | null>(null);
	const [latestTurn, setLatestTurn] = React.useState<GameTurn>("NONE");
	const [latestPlayerParity, setLatestPlayerParity] = React.useState<number>(0);
	 
	// these static datas are set once on first update
	const [numHillsOnMap, setNumHillsOnMap] = React.useState<number | null>(null);
	const [maxTimePerBot, setMaxTimePerBot] = React.useState<number | null>(null);

	React.useEffect(() => {
		return subscribeToGameOrFrameChanges(
			(entirePGN: GamePGN, frame: number) => {

				// setting the one-off data
				setMaxTimePerBot(prev => {
					if (prev !== null) return prev;
					return entirePGN.p2_time_left[frame] ?? FALLBACK_MAX_TIME_PER_BOT;
				});
				setNumHillsOnMap(prev => {
					if (prev !== null) return prev;

					// going thru the 2d hill_mapping array and find # of unique nonzero elements
					const hillSet = new Set<number>();
					for (const row of entirePGN.hill_mapping) {
						for (const cell of row) {
							if (cell !== 0) {
								hillSet.add(cell);
							}
						}
					}
					return hillSet.size;
				});

				// THE REAL AMERICAN PATRIOTS (data that updates each turn)
				const p1_hills_controlled = (entirePGN.p1_max_stamina[frame] !== undefined)?
					Math.floor((entirePGN.p1_max_stamina[frame] - MAX_STAMINA_BASE) / MAX_STAMINA_GAIN_PER_HILL)
				: null;
				const p2_hills_controlled = (entirePGN.p2_max_stamina[frame] !== undefined)?
					Math.floor((entirePGN.p2_max_stamina[frame] - MAX_STAMINA_BASE) / MAX_STAMINA_GAIN_PER_HILL)
				: null;
				setRenderedState({
					p1_stamina: entirePGN.p1_stamina[frame] ?? null,
					p2_stamina: entirePGN.p2_stamina[frame] ?? null,
					p1_max_stamina: entirePGN.p1_max_stamina[frame] ?? null,
					p2_max_stamina: entirePGN.p2_max_stamina[frame] ?? null,
					p1_hills_controlled,
					p2_hills_controlled,
					p1_territory: entirePGN.p1_territory[frame] ?? null,
					p2_territory: entirePGN.p2_territory[frame] ?? null,
					p1_time_left: entirePGN.p1_time_left[frame] ?? null,
					p2_time_left: entirePGN.p2_time_left[frame] ?? null,
				});

				// actions[i] can be an OBJECT instead of array if its only one action
				// in that case, wrap it in an array so that the PreviousActionCard can always expect an array
				const latestActions = entirePGN.actions[frame];
				if (latestActions && latestActions !== "NONE") {
					if (typeof latestActions === "object" && !Array.isArray(latestActions)) {
						setLatestTurn([latestActions]);
					} else {
						setLatestTurn(latestActions);
					}
				}
				setLatestPlayerParity(entirePGN.parity_playing[frame]);
			}
		);
	}, [subscribeToGameOrFrameChanges]);

	const totalTerritory = (renderedState?.p1_territory ?? 0) + (renderedState?.p2_territory ?? 0);
	const blueTerritoryShare = totalTerritory > 0 ? (renderedState?.p1_territory ?? 0) / totalTerritory : 0;
	const greenTerritoryShare = totalTerritory > 0 ? (renderedState?.p2_territory ?? 0) / totalTerritory : 0;

	return (
		<div className='flex flex-col gap-4'>

			<div className='flex flex-col items-center gap-1'>
				<div className='game-info-row'>
					<div>{renderedState?.p1_territory ?? '-'}</div>
					<Image unoptimized src="/sprites/territory.png" alt="territory" width={64} height={64} />
					<div>{renderedState?.p2_territory ?? '-'}</div>
				</div>

				<FilledBarDoubleSide
				className='h-4'
				leftFilledProportion={blueTerritoryShare}
				rightFilledProportion={greenTerritoryShare}
				leftBackground='hsl(var(--team-blue-color))'
				rightBackground='hsl(var(--team-green-color))'
				background='hsl(var(--muted))' />

				<span className='text-xs text-muted-foreground'>TERRITORY</span>
			</div>

			{/* custom gameinforow since we need one FilledBarDoubleSide instad of two normal FilledBars */ }
			<div className='flex flex-col items-center gap-1'>
				<div className='game-info-row'>
					<div>{renderedState?.p1_hills_controlled ?? '-'}</div>
					<Image unoptimized src="/sprites/hills_controlled.png" alt="hills" width={64} height={64} />
					<div>{renderedState?.p2_hills_controlled ?? '-'}</div>
				</div>

				<FilledBarDoubleSide
				className='h-4'
				leftFilledProportion={renderedState?.p1_hills_controlled ?? 0}
				rightFilledProportion={renderedState?.p2_hills_controlled ?? 0}
				leftBackground='hsl(var(--team-blue-color))'
				rightBackground='hsl(var(--team-green-color))'
				background='hsl(var(--muted))' />
				
				<span className='text-xs text-muted-foreground'>HILLS</span>
			</div>

			<GameInfoRow
			label='STAMINA'
			icon={<Image unoptimized src="/sprites/stamina.png" alt="stamina" width={64} height={64} />}
			blueVal={
				<p className='flex items-baseline justify-between gap-2 mb-2'>
					<span className='text-[0.75em] leading-none text-muted-foreground'>({renderedState?.p1_max_stamina ?? '-'})</span>
					<span className='leading-none'>{renderedState?.p1_stamina ?? '-'}</span>
				</p>
			}
			greenVal={
				<p className='flex items-baseline justify-between gap-2 mb-2'>
					<span className='leading-none'>{renderedState?.p2_stamina ?? '-'}</span>
					<span className='text-[0.75em] leading-none text-muted-foreground'>({renderedState?.p2_max_stamina ?? '-'})</span>
				</p>
			}
			blueFillProportion={
				(renderedState?.p1_stamina != null && renderedState.p1_max_stamina)? 
					renderedState.p1_stamina / Math.max(renderedState.p1_max_stamina, 1)
				: 
					0
			}
			greenFillProportion={
				(renderedState?.p2_stamina != null && renderedState.p2_max_stamina)? 
					renderedState.p2_stamina / Math.max(renderedState.p2_max_stamina, 1)
				: 
					0
			} />

			<GameInfoRow
			label='TIME'
			icon={<Image unoptimized src="/sprites/time.png" alt="time" width={64} height={64} />}
			blueVal={renderedState?.p1_time_left?.toFixed(2) ?? '-'}
			greenVal={renderedState?.p2_time_left?.toFixed(2) ?? '-'}
			blueFillProportion={
				(renderedState?.p1_time_left != null && maxTimePerBot)?
					renderedState.p1_time_left / maxTimePerBot
				:
					0
			}
			greenFillProportion={
				(renderedState?.p2_time_left != null && maxTimePerBot)?
					renderedState.p2_time_left / maxTimePerBot
				:
					0
			} />

			<PreviousActionCard actions={latestTurn} player_parity={latestPlayerParity} />
		</div>
	);
};
