import React from 'react';

export const GLICKO_UNRATED = -1;

type EloDisplayProps = {
	value?: number | 'unrated' | null; // null = unknown, 'unrated' = unrated
	decimalPlaces?: number;
};

export const EloDisplay = ({ value, decimalPlaces = 0 }: EloDisplayProps) => {

	const specialText = value === 'unrated'?
		'Unrated'
	: value == null?
		'Unknown'
	:
		null;

	return !specialText? (
		<p className='font-bold font-mono w-fit' title={value!.toString()}>
			<span className='text-secondary-foreground'>[</span>
			<span className='text-primary'>{(value as number).toFixed(decimalPlaces)}</span>
			<span className='text-secondary-foreground'>]</span>
		</p>
	)	: (
		<p className='font-bold text-[0.8em] leading-tight font-mono w-fit'>
			<span className='text-muted-foreground'>[</span>
			<span className='text-muted-foreground'>{specialText}</span>
			<span className='text-muted-foreground'>]</span>
		</p>
	);
};
