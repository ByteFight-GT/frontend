import React from 'react';

export const GLICKO_UNRATED = -1;

type EloDisplayProps = {
	value: number | null; // -1 or null = unrated
	decimalPlaces?: number;
};

export const EloDisplay = ({ value, decimalPlaces = 0 }: EloDisplayProps) => {

	const showUnrated = value === null || value === undefined || value === -1;

	return !showUnrated? (
		<p className='font-bold font-mono w-fit' title={value.toString()}>
			<span className='text-secondary-foreground'>[</span>
			<span className='text-primary'>{value.toFixed(decimalPlaces)}</span>
			<span className='text-secondary-foreground'>]</span>
		</p>
	)	: (
		<p className='font-bold text-[0.8em] leading-tight font-mono w-fit'>
			<span className='text-muted-foreground'>[</span>
			<span className='text-muted-foreground'>Unrated</span>
			<span className='text-muted-foreground'>]</span>
		</p>
	);
};
