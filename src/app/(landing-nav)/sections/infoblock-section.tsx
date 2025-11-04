'use client'

import InfoBlock from '@/components/info-block';
import React from 'react';

export const InfoBlockSection = () => {
	return (
		<section title="Information" className="w-full flex gap-12 max-w-[1248px] flex-wrap justify-center">
			<div data-aos="fade-right" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit h-fit">
				<InfoBlock title="What is ByteFight?" subheading="Basic Info" desc="ByteFight is a month-long coding competition where you will submit AI bots to play turn-based strategy games. We provide an engaging platform with a rating leaderboard, esports-style tournaments, cash prizes, and opportunities with corporate sponsors." />
			</div>
			<div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit h-fit">
				<InfoBlock title="Can I Play?" subheading="Getting Started" desc="ByteFight is currently open to all Georgia Tech students, from beginners to experts alike! We will be hosting workshops on essential techniques, algorithms, and concepts to help you craft your bots, so feel free to play even if you're new to coding!" />
			</div>
		</section>
	);
};
