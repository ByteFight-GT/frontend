'use client';

import prizes from '@/content/prizes.json';

export const PrizesSection = () => {
	return (
		<section title="Prizes" className="w-full flex m-4 gap-8 max-w-[1248px] flex-wrap items-center justify-center xl:justify-between">
			<div className="max-w-lg h-fit">
				<h2 className="!leading-tight text-4xl sm:text-5xl md:text-6xl text-foreground">
					Compete for <span className="text-primary font-semibold">$5000</span> in Prizes
				</h2>
				<p className="mt-4 text-lg text-secondary-foreground">
					Plus Internship Opportunities, Recruiter Connections, and More!
				</p>
			</div>
			<div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="max-w-[39rem] w-full text-foreground">
				{prizes.map((prize) => (
					<div key={prize.title} className="mb-4">
						<span className={prize.titleClassNames}>{prize.title}</span>
						<ul>
						{prize.content.map((item, index) => (
							<li key={index} className="text-secondary-foreground">{item}</li>
						))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
};