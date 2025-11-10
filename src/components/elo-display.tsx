import React from 'react';

type EloDisplayProps = {
	value: number | null; // -1 or null = unrated
	decimalPlaces?: number;
};

export const EloDisplay = ({ value, decimalPlaces = 0 }: EloDisplayProps) => {

	const showUnrated = value === null || value === undefined || value === -1;

	return !showUnrated? (
		<p className='font-bold font-mono'>
			<span className='text-muted-foreground'>[</span>
			<span className='text-primary'>{value.toFixed(decimalPlaces)}</span>
			<span className='text-muted-foreground'>]</span>
		</p>
	)	: (
		<p className='font-semibold text-muted-foreground italic'>
			Unrated
		</p>
	);
};
