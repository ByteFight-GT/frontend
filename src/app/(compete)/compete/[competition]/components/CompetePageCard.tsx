import React from 'react';
import { cn } from '@/utils/shadcn';

type CompetePageCardProps = {
	header?: string;
	children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export const CompetePageCard = ({header, children, className, ...rest}: CompetePageCardProps) => (
	<div className={cn("compete-page-card", className)} {...rest}>
		<h2 className="compete-page-card-header">{header}</h2>
		{children}
	</div>
);
