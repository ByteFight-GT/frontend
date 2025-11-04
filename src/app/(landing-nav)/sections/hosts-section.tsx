'use client';

import Link from "next/link";
import Image from "next/image";

export const HostsSection = () => {
	return (
		<section title="Hosted By" className="w-full flex flex-col gap-8 justify-center items-center">
			<h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground font-semibold text-center">Hosted By</h2>
			<div className="flex flex-row justify-center space-x-16">
				<Link href="/">
					<Image src="/logo.png" width={264} height={204} alt="bytefight" className="cursor-pointer bright-on-hover rounded-xl w-auto h-auto" />
				</Link>
				<Link href="https://www.instagram.com/aigatech/">
					<Image src="/sponsors/logo-aigt.png" width={240} height={240} alt="aigt" className="cursor-pointer bright-on-hover rounded-xl w-auto h-auto" />
				</Link>
			</div>
		</section>
	);
};
