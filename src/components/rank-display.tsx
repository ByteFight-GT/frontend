'use client';

import React from 'react';
import './rank-display.css';

type RankDisplayProps = {
	rank?: number | undefined; // null = unknown
};

export const RankDisplay = (props: RankDisplayProps) => {
	return (
		<div className='leading-tight'>
			<span className={`font-mono font-bold text-muted-foreground text-[0.8em]`}>
				#
			</span>
			<span className={`font-mono font-bold rank-display r${props.rank}`}>
				{props.rank || '?'}
			</span>
		</div>
	);
};
