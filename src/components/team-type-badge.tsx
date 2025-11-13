"use client";

import React from 'react';

import './team-type-badge.css';
import { PublicTeamDtoType } from '@/api/model';
import { Tooltip, TooltipContent, TooltipProvider } from './ui/tooltip';
import { TooltipTrigger } from '@radix-ui/react-tooltip';

type TeamTypeBadgeProps = {
	teamType: PublicTeamDtoType;
};

const TEAM_TYPE_LABELS = {
	"NORMAL": {
		text: "",
		tooltip: ""
	},
	"DEV": {
		text: "DEV",
		tooltip: "This team contains one or more ByteFight developers. As such, it won't be counted in the final leaderboard, and won't be eligible for official tournaments/prizes."
	},
	"TA_BOT": {
		text: "TA",
		tooltip: "This team was created by a member of the instructional team for a class that ByteFight is partnering with."
	}
} as const;

export const TeamTypeBadge = (props: TeamTypeBadgeProps) => {
	const display = TEAM_TYPE_LABELS[props.teamType];
	
	if(!display) return null;
	
	if (!display.text) {
		return null;
	}

	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger className='flex items-center'>
					<div className={`team-type-badge t-${props.teamType}`}>
						{display.text}
					</div>
				</TooltipTrigger>
				<TooltipContent>
					<p className='font-family-normal font-normal max-w-96 text-wrap'>{display.tooltip}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};
