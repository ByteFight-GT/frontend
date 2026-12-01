'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';
import './rank-display.css';

type RankDisplayProps = React.HTMLAttributes<HTMLDivElement> & {
	rank?: number | null; // null = unknown
};

export const RankDisplay = ({ rank, className, ...outerProps }: RankDisplayProps) => {
	return (
		<div {...outerProps} className={twMerge('leading-tight', className)}>
			<span className={`font-mono font-bold text-muted-foreground text-[0.8em]`}>
				#
			</span>
			<span
				className={
					rank == null
						? 'font-mono font-bold text-muted-foreground'
						: `font-mono font-bold rank-display r${rank}`
				}
			>
				{rank ?? '?'}
			</span>
		</div>
	);
};
