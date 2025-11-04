'use client'

import Image from 'next/image';
import React from 'react';

import sponsors from './sponsors.json';

const SPONSOR_LOGOS_DIR = '/sponsors/' // this should be in the public/ folder
export const SponsorSection = () => {
	return (
		<section title="Sponsors" className="w-full">
			<h2 className="font-bold text-3xl md:text-4xl text-center text-foreground mb-2 sm:mb-6">Sponsors</h2>
			<br />
			
			<div className='flex items-center justify-center gap-x-4 lg:gap-x-8 gap-y-8 lg:gap-y-16 flex-wrap'>
				{sponsors.map((sponsor) => (
					<Image
					width={300}
					height={200}
					key={sponsor.name}
					alt={sponsor.name} 
					src={`${SPONSOR_LOGOS_DIR}${sponsor.logo}`}
					className="hover:brightness-105 transition duration-100" />
				))}
			</div>

		</section>
	);
};
