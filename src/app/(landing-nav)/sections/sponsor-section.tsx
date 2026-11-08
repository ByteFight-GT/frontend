'use client'

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import sponsors from '@/content/sponsors.json';


const TIER_STYLES = {
	0: {
		name: 'Partner',
		color: '--sponsor-supporter-tier',
		iconPath: '/sponsors/tier_icons/supporter.png',
		scale: 1,
		mobileScale: 0.6,
	},
	1: {
		name: 'Challenger',
		color: '--sponsor-challenger-tier',
		iconPath: '/sponsors/tier_icons/challenger.png',
		scale: 1.5,
		mobileScale: 0.75,
	},
	2: {
		name: 'Champion',
		color: '--sponsor-champion-tier',
		iconPath: '/sponsors/tier_icons/champion.png',
		scale: 2,
		mobileScale: 0.9,
	},
	3: {
		name: 'Legend',
		color: '--sponsor-legend-tier',
		iconPath: '/sponsors/tier_icons/legend.png',
		scale: 2.5,
		mobileScale: 1,
	},
} as const;

type SponsorLogoProps = {
	sponsor: (typeof sponsors)[keyof typeof sponsors][number];
	scale: number;
	mobileScale: number;
};
const SponsorLogo = (props: SponsorLogoProps) => {
	// dynamic scaling based on aspect ratio
	const [aspectRatio, setAspectRatio] = React.useState(3); // w/h
	const baseSz = props.scale * 120;

	// nerf width a little for smaller aspect ratios
	// W formula desmos.com/calculator/qr6fbjyegf
	const scaleFactor = aspectRatio < 3? 1-Math.pow(aspectRatio-3, 2)/20 : 1;
	return (
		<Link
		href={props.sponsor.link}
		target="_blank"
		rel="noopener noreferrer"
		aria-label={props.sponsor.name}
		className="sponsor-logo relative shrink-0 transition-opacity hover:opacity-80 max-w-full"
		style={{
			width: scaleFactor * baseSz,
			height: scaleFactor * baseSz / aspectRatio,
			'--sponsor-mobile-width': `${props.mobileScale * 100}%`,
		} as React.CSSProperties}
		>
			<Image
			fill
			alt={props.sponsor.name}
			src={`/sponsors/${props.sponsor.logo}`}
			className="object-contain"
			onLoad={(event) => {
				const image = event.currentTarget;
				setAspectRatio(image.naturalWidth / image.naturalHeight);
			}} />
		</Link>
	);
};

export const SponsorSection = () => {
	return (
		<section title="Sponsors" className="w-full z-10">
			<h2 className="font-semibold text-5xl text-center text-foreground mb-8">Meet our Sponsors</h2>

			<div className="mx-auto flex max-w-6xl flex-col">
				{Object.entries(sponsors)
					.sort(([tierA], [tierB]) => Number(tierB) - Number(tierA))
					.map(([tier, tierSponsors], idx) => {
						const tierConfig = TIER_STYLES[Number(tier)];
						return <React.Fragment key={tier}>

							{idx > 0 && <hr className="my-4 border-border" />}

							<div className="sponsors-tier-layer" style={{ '--sponsor-tier-layer-color': `var(${tierConfig.color})` } as React.CSSProperties}>
								<div className="flex flex-col items-center justify-center gap-2">
									<Image
										width={tierConfig.scale * 40}
										height={tierConfig.scale * 40}
										alt={`${tierConfig.name} sponsor tier`}
										src={tierConfig.iconPath}
									/>
									<span
										className={`font-mono uppercase font-medium text-lg`}
										style={{ color: `hsl(var(${tierConfig.color}))` }}
									>
										{tierConfig.name} Tier
									</span>
								</div>

								<div className="flex flex-wrap items-center max-md:flex-col max-md:justify-center gap-8">
									{tierSponsors.map((sponsor) => (
										<SponsorLogo
											key={sponsor.name}
											sponsor={sponsor}
											scale={tierConfig.scale}
											mobileScale={tierConfig.mobileScale}
										/>
									))}
								</div>
							</div>
						</React.Fragment>
					})}
			</div>

		</section>
	);
};
