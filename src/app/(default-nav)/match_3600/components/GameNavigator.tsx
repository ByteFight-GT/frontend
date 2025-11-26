import React from 'react'
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { Range } from 'react-range';

import './GameNavigator.css';

const speeds = [
	{ label: "1x", value: 200 },
	{ label: "2x", value: 100 },
	{ label: "4x", value: 50 },
	{ label: "8x", value: 25 },
];

interface GameNavigatorProps {
	setRound: (rd: number) => void,
	currRound: number,
	maxRounds: number,

	setSpeed: (spd: number) => void,
	currSpeed: number,

	setPlaying: (to: boolean) => void,
	isPlaying: boolean,
}
export const GameNavigator = (props: GameNavigatorProps) => {
	return (
		<div className="game-navigator-container">
			<div className='flex gap-2 items-center gamenav-area-1 w-fit'>
				<span className='text-xl'>
					<span className='font-bold'>
						{(props.currRound + 1).toString().padStart(props.maxRounds.toString().length, '0')}
					</span>
					<span className='text-secondary-foreground'>
						/{props.maxRounds}
					</span>
				</span>

				<Button 
				disabled={props.currRound <= 0}
				title='Previous Move'
				size="iconsm"
				onClick={() => props.setRound(props.currRound - 1)}>
					<ChevronLeftIcon />
				</Button>

				<Button 
				disabled={props.currRound >= props.maxRounds - 1}
				title='Next Move'
				size="iconsm"
				onClick={() => props.setRound(props.currRound + 1)}>
					<ChevronRightIcon />
				</Button>
			</div>

			{props.maxRounds > 0 && 
				<div className='gamenav-area-2'>
					<Range
					values={props.currRound? [props.currRound]: [0]}
					step={1}
					min={0}
					max={props.maxRounds - 1}
					onChange={(values) => props.setRound(values[0])}
					renderTrack={RangeTrack}
					renderThumb={RangeThumb} />
				</div>
			}

			<ButtonGroup className='gamenav-area-3 w-fit'>
				<Button title="Play/Pause" variant="secondary" size="iconsm" onClick={() => props.setPlaying(!props.isPlaying)}>
					{props.isPlaying? <PauseIcon /> : <PlayIcon />}
				</Button>

				{speeds.map((speed) => (
					<Button 
					title={`${speed.label} Speed`}
					variant={speed.value === props.currSpeed? "default": "secondary"}
					size="iconsm" 
					onClick={() => props.setSpeed(speed.value)}
					key={speed.value}>
						{speed.label}
					</Button>
				))}
			</ButtonGroup>
		</div>
	);
}

// this stuff is for the slider 
function RangeTrack({ props, children }) {
	const {key, ...rest} = props;
	return (
		<div key={key} {...rest} className='gamenav-slider-track'>
			{children}
		</div>
	);
}
function RangeThumb({ props }) {
	const {key, ...rest} = props;
	return (
		<div key={key} {...rest} className='gamenav-slider-thumb' />
	);
}