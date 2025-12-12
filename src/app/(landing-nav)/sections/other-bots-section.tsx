'use client';

import React from 'react';

export const PlayOtherBotsSection = () => {
	return (
		<section title="Play Against Other Bots" className="w-full flex flex-col xl:flex-row gap-8 max-w-[1248px] flex-wrap justify-center items-center xl:justify-between">
			<h2 className="!leading-tight text-4xl sm:text-5xl md:text-6xl text-foreground max-w-xl">Play Against Other Bots in <span className="text-primary font-semibold">Hourly Matches</span></h2>

			<div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit flex gap-6 card-shadow">
				<video className='rounded-xl landing-card-shadow' height={460} width={460} autoPlay muted loop preload="none">
					<source src="/snakeexample.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>
			</div>
		</section>
	);
};
