"use client";

import React from 'react'
import { Button, ButtonGroup } from '@/components';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { Range } from 'react-range';

import { useVisualizer, type GameResult } from '@/gamerenderer/competitions/connect4';
import { maxFrameIdx } from '../util';

import styles from './GameNavigator.module.css';

const speeds = [
	{ label: "1x", value: 1 },
	{ label: "2x", value: 2 },
	{ label: "4x", value: 4 },
	{ label: "8x", value: 8 },
	{ label: "16x", value: 16 },
];

type GameNavigatorProps = {
	finalResult: GameResult;
	setMatchResult: React.Dispatch<React.SetStateAction<GameResult | null>>;
};

export const GameNavigator = ({ finalResult, setMatchResult }: GameNavigatorProps) => {
	const {
		subscribeToGameOrFrameChanges,
		setRenderedGameFrame,
		incrementRenderedGameFrame,
		autoAdvance,
		setAutoAdvance,
		playbackSpeed,
		setPlaybackSpeed
	} = useVisualizer();

	// state to show, received from visualizer subscription
	const [maxGameFrame, setMaxGameFrame] = React.useState(0);
	const [currFrameIdx, setCurrFrameIdx] = React.useState<number>(0);

	const controlsDisabled = maxGameFrame <= 0;

	// get live updates from game managers
	React.useEffect(() => {
		return subscribeToGameOrFrameChanges(
			(entirePGN, currGameFrame, frameIdx) => {
				if (!entirePGN || !currGameFrame) return;

				const lastFrame = maxFrameIdx(entirePGN);
				setMaxGameFrame(lastFrame);
				setCurrFrameIdx(frameIdx);

				setMatchResult(prev => {
					if (prev !== null) return prev; // keep it if already revealed
					// lastFrame is 0 before a game is loaded, which would spoil the
					// result the instant the page mounts - so require a real game.
					if (lastFrame > 0 && frameIdx === lastFrame) return finalResult; // surprise!!!!
					else return null; // still hidden cuz game not over
				});
			}
		);
	}, [finalResult, setMatchResult, subscribeToGameOrFrameChanges]);


	// components for the slider
	const RenderSliderTrack = React.useCallback(({ props, children }) => {
		const {key, ...rest} = props;
		return (
			<div
				key={key}
				{...rest}
				className={`${styles['gamenav-slider-track']} ${controlsDisabled ? styles.disabled : ''}`}
			>
				{children}
			</div>
		);
	}, [controlsDisabled]);

	const RenderSliderThumb = React.useCallback(({ props }) => {
		if (controlsDisabled) return null; // hide the thumb if controls are disabled
		const {key, ...rest} = props;
		return (
			<div key={key} {...rest} className={styles['gamenav-slider-thumb']} />
		);
	}, [controlsDisabled]);


	// keybinds map
	const KEYBINDS_MAP = React.useMemo(() => ({
		"Space": () => setAutoAdvance(prev => !prev),
		"ArrowRight": () => incrementRenderedGameFrame(1),
		"KeyD": () => incrementRenderedGameFrame(1),
		"ArrowLeft": () => incrementRenderedGameFrame(-1),
		"KeyA": () => incrementRenderedGameFrame(-1),
		"Digit1": () => setPlaybackSpeed(1),
		"Digit2": () => setPlaybackSpeed(2),
		"Digit4": () => setPlaybackSpeed(4),
		"Digit8": () => setPlaybackSpeed(8),
	}), [incrementRenderedGameFrame, setAutoAdvance, setPlaybackSpeed]);

	React.useEffect(() => {
		if (controlsDisabled) return; // disable keybinds if controls are disabled

		const handleKeyDown = (e: KeyboardEvent) => {
			const keybind = KEYBINDS_MAP[e.code];
			if (keybind) {
				e.preventDefault();
				keybind();
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [KEYBINDS_MAP, controlsDisabled]);


	return (
		<div className={styles['gamenav-container']}>
			<div className={`flex gap-2 items-center ${styles['gamenav-area-1']}`}>
				<div className='flex justify-center text-secondary-foreground'>
					<span className='w-[4ch] text-right tabular-nums text-foreground font-bold'>
						{controlsDisabled? "-" : currFrameIdx}
					</span>
					/
					<span className='w-[4ch] text-left tabular-nums'>
						{controlsDisabled? "-" : maxGameFrame}
					</span>
				</div>

				<ButtonGroup>
					<Button
					disabled={controlsDisabled}
					size="icon"
					onClick={() => {
						setAutoAdvance(false);
						incrementRenderedGameFrame(-1);
					}}>
						<ChevronLeftIcon />
					</Button>

					<Button
					disabled={controlsDisabled}
					size="icon"
					onClick={() => {
						setAutoAdvance(false);
						incrementRenderedGameFrame(1);
					}}>
						<ChevronRightIcon />
					</Button>
				</ButtonGroup>
			</div>

			<div className={styles['gamenav-area-2']}>
				<Range
				disabled={controlsDisabled}
				min={0}
				max={controlsDisabled? 1 : maxGameFrame} // 1 if disabled just so rendering doesnt break. Shouldnt be usable anyway
				step={1}
				values={controlsDisabled? [0] : [Math.min(currFrameIdx, maxGameFrame)]}
				onChange={(values) => {
					// blur this element to prevent keybinds from doublecounting (see GameWindow)
					if (document.activeElement instanceof HTMLElement) {
						document.activeElement.blur();
					}
					setAutoAdvance(false);
					setRenderedGameFrame(values[0]);
				}}
				renderTrack={RenderSliderTrack}
				renderThumb={RenderSliderThumb} />
			</div>

			<ButtonGroup className={styles['gamenav-area-3']}>
				<Button
				disabled={controlsDisabled}
				variant={autoAdvance? "default": "secondary"}
				size="icon"
				onClick={() => setAutoAdvance(prev => !prev)}>
					{autoAdvance? <PauseIcon /> : <PlayIcon />}
				</Button>

				{speeds.map((speed) => (
					<Button
					variant={speed.value === playbackSpeed? "default": "secondary"}
					size="icon"
					onClick={() => setPlaybackSpeed(speed.value)}
					key={speed.value}>
						{speed.label}
					</Button>
				))}
			</ButtonGroup>
		</div>
	);
};
