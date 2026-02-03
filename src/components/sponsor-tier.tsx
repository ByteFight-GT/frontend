"use client";

import React from 'react';
import Image from 'next/image';

type SponsorTierBadgeProps = {
	tier: number;
};

export const SPONSOR_TIERS = {
	0: {
		"title": "Partner",
		"color": "--sponsor-supporter-tier",
		"iconpath": "/sponsors/tier_icons/supporter.png"
	},
	1: {
		"title": "Challenger Tier",
		"color": "--sponsor-challenger-tier",
		"iconpath": "/sponsors/tier_icons/challenger.png"
	},
	2: {
		"title": "Champion Tier",
		"color": "--sponsor-champion-tier",
		"iconpath": "/sponsors/tier_icons/champion.png"
	},
	3: {
		"title": "Main Sponsor",
		"color": "--sponsor-main-tier",
		"iconpath": "/sponsors/tier_icons/champion.png"
	}
};

export const SponsorTierBadge = (props: SponsorTierBadgeProps) => {
	return (
		<span className='inline-flex items-center w-fit'>
			<Image
			width={24}
			height={24}
			alt={SPONSOR_TIERS[props.tier].title}
			src={SPONSOR_TIERS[props.tier].iconpath}
			className="w-[1em]"/>
			&nbsp;
			<span
			className="font-mono uppercase"
			style={{ color: `hsl(var(${SPONSOR_TIERS[props.tier].color}))` }}>
				{SPONSOR_TIERS[props.tier].title}
			</span>
		</span>
	);
};
