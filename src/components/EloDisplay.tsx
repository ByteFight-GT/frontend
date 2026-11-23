import { cn } from '@/utils/shadcn';
import React from 'react';

export const GLICKO_UNRATED = -1;

const DEFAULT_CLASSES_NONSPECIAL = 'font-bold font-mono w-fit';
const DEFAULT_CLASSES_SPECIAL = 'font-bold leading-tight font-mono w-fit';

type EloDisplayProps = {
	value?: number | 'unrated' | null; // null = unknown, 'unrated' = unrated
	decimalPlaces?: number;
} & React.HTMLAttributes<HTMLParagraphElement>;
export const EloDisplay = ({
	value,
	decimalPlaces = 0,
	className,
	title,
	...rest
}: EloDisplayProps) => {

	const specialText = value === 'unrated' || !value? "???" : null;

	// show exact value on hover if not special text
	const hoverTitle = !specialText? (title ?? value?.toString()) : "Unrated";

	return !specialText? (
		<p className={cn(DEFAULT_CLASSES_NONSPECIAL, className)} {...rest} title={hoverTitle}>
			<span className='text-secondary-foreground'>[</span>
			<span className='text-primary'>{(value as number).toFixed(decimalPlaces)}</span>
			<span className='text-secondary-foreground'>]</span>
		</p>
	)	: (
		<p className={cn(DEFAULT_CLASSES_SPECIAL, className)} {...rest} title={hoverTitle}>
			<span className='text-muted-foreground'>[</span>
			<span className='text-muted-foreground'>{specialText}</span>
			<span className='text-muted-foreground'>]</span>
		</p>
	);
};
