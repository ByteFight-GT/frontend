'use client'

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import sponsors from '@/content/sponsors.json';
import { Button } from '@/components/ui/button';
import { ArrowUpRightIcon } from 'lucide-react';
import { SponsorTierBadge } from '@/components/sponsor-tier';

const SPONSOR_LOGOS_DIR = '/sponsors/' // this should be in the public/ folder
export const SponsorSection = () => {
	return (
		<section title="Sponsors" className="w-full z-10">
			<h2 className="font-semibold text-3xl text-center text-foreground mb-2 sm:mb-6">Sponsors</h2>
			<br />
			
			<div className='flex justify-center gap-4 lg:gap-8 flex-wrap'>
				{sponsors.map((sponsor) => (
					<Link href={sponsor.link} target="_blank" rel="noopener noreferrer" key={sponsor.name}>
						<div className='lg:w-96 w-full h-full sponsor-card card-shadow'>
							<div className='w-full h-48 overflow-hidden' style={{backgroundColor: sponsor.imageBgColor || 'black'}}>
								<Image
								width={384} // these dont do anything but are still reqd?? wtf nextjs
								height={192} // these dont do anything but are still reqd?? wtf nextjs
								key={sponsor.name} 
								alt={sponsor.name} 
								src={`${SPONSOR_LOGOS_DIR}${sponsor.logo}`}
								className="w-full h-full object-contain" />
							</div>

							<hr />

							<div className='flex flex-col flex-grow p-4 gap-1'>
								<h3 className='text-xl font-semibold text-foreground'>{sponsor.name}</h3>

								<p className='text-sm'>
									<SponsorTierBadge tier={sponsor.tier} />
								</p>

								<p className='flex-grow text-secondary-foreground text-sm'>
									{sponsor.desc}
								</p>
								<br />

								<Button className='mt-auto'>Explore <ArrowUpRightIcon /></Button>
							</div>
						</div>
					</Link>
				))}
			</div>

		</section>
	);
};
