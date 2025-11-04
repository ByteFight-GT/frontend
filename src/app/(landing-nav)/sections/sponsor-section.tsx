'use client'

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import sponsors from '../content/sponsors.json';

const SPONSOR_LOGOS_DIR = '/sponsors/' // this should be in the public/ folder
export const SponsorSection = () => {
	return (
		<section title="Sponsors" className="w-full z-10">
			<h2 className="font-semibold text-2xl md:text-3xl text-center text-foreground mb-2 sm:mb-6">Sponsors</h2>
			<br />
			
			<div className='flex items-center justify-center gap-x-4 lg:gap-x-8 gap-y-8 lg:gap-y-16 flex-wrap'>
				{sponsors.map((sponsor) => (
					<Link href={sponsor.link} target="_blank" rel="noopener noreferrer" key={sponsor.name}>
						<Image
						width={300}
						height={300}
						key={sponsor.name}
						alt={sponsor.name} 
						src={`${SPONSOR_LOGOS_DIR}${sponsor.logo}`}
						className="cursor-pointer w-auto h-auto bright-on-hover rounded-xl" />
					</Link>
				))}
			</div>

		</section>
	);
};
