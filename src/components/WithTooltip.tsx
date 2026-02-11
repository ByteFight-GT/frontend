"use client";

import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipTriggerProps } from '@radix-ui/react-tooltip';

type WithTooltipProps = {
	children?: React.ReactNode;
	tooltipContent?: React.ReactNode;
} & (TooltipTriggerProps & React.RefAttributes<HTMLButtonElement>);

export const WithTooltip = ({children, tooltipContent, ...rest}: WithTooltipProps) => {
	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger {...rest}>
					{children}
				</TooltipTrigger>
				<TooltipContent>
					{tooltipContent}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};
