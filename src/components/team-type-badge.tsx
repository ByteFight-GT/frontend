"use client";

import React from 'react';

import './team-type-badge.css';
import { PublicTeamDtoType } from '@/api/model';

type TeamTypeBadgeProps = {
	teamType: PublicTeamDtoType
};

const TEAM_TYPE_LABELS: Record<PublicTeamDtoType, string> = {
	"NORMAL": "",
	"TA_BOT": "TA",
} as const;

export const TeamTypeBadge = (props: TeamTypeBadgeProps) => {

	const displayText = TEAM_TYPE_LABELS[props.teamType];
	if (!displayText) {
		return null;
	}

	return (
		<div className={`team-type-badge t${props.teamType}`}>
			{displayText}
		</div>
	);
};
