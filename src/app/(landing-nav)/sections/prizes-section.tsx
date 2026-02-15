'use client';

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import prizes from '@/content/prizes.json';

export const PrizesSection = () => {
	return (
		<section title="Prizes" className="w-full flex m-4 gap-8 max-w-[1248px] flex-wrap items-center justify-center xl:justify-between">
			<div className="max-w-lg h-fit">
				<h2 className="!leading-tight text-4xl sm:text-5xl md:text-6xl text-foreground">
					Compete for <span className="text-primary font-semibold">$2000</span> in Prizes
				</h2>
				<ul className="mt-4 text-lg sm:text-xl text-foreground">
					<li>Millennium early internship application</li>
					<li>One-to-one mentoring</li>
				</ul>
			</div>
			<div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="max-w-[39rem] w-full text-foreground">
				<Accordion type="single" collapsible defaultValue="first-place">

					{prizes.map((prize) => (
						<AccordionItem value={prize.title} key={prize.title}>
							<AccordionTrigger>
								<span className={prize.titleClassNames}>{prize.title}</span>
							</AccordionTrigger>
							<AccordionContent>
								<ul>
								{prize.content.map((item, index) => (
									<li key={index}>{item}</li>
								))}
								</ul>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
};
