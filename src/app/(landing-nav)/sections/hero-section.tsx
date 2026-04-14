'use client';

import React from 'react';
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDaysIcon } from 'lucide-react';
import Link from 'next/link';
import { DEFAULT_COMPETE_PATH } from '@/utils/competition';

const fadeUpContainer = {
	hidden: { opacity: 1 },
	visible: {
		transition: { staggerChildren: 0.2 }
	},
};

const fadeUpVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const heroTextVariants = {
	enter: { opacity: 0, y: 10 },
	center: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: 5 },
};

const HERO_PHRASE_SWITCH_INTERVAL = 3000; // in ms

// split like this cuz roopjeet thinks the whitespace in the monospaced font is too big
const heroTextPhrases = [
	["algo","knowledge",],
	["AI","skills",],
	["problem","solving",],
	["game","theory",],
	["coding","mastery",],
	["strategic","mind",],
	["game","sense",],
	["programming","aura",],
];

export default function Hero() {

	// cycling thru the hero text
	const [index, setIndex] = React.useState(0);
	React.useEffect(() => {
		const interval = setInterval(() => {
			setIndex((prev) => (prev + 1) % heroTextPhrases.length);
		}, HERO_PHRASE_SWITCH_INTERVAL);
		return () => clearInterval(interval);
	}, []);

	return (
		<motion.div
		className="flex flex-col justify-center items-center gap-4 my-12 lg:mt-0"
		variants={fadeUpContainer}
		initial="hidden"
		animate="visible">

			{/* main hero text */}
			<h1 className="
			text-3xl sm:text-4xl md:text-6xl xl:text-7xl
			flex flex-col text-foreground text-center ">
				<motion.span 
				variants={fadeUpVariants} 
				className="block">
					Level up your
				</motion.span>

				<motion.span 
				variants={fadeUpVariants} 
				className="block">
					<AnimatePresence mode="wait">
						<motion.span
						key={heroTextPhrases[index][0]+heroTextPhrases[index][1]}
						variants={heroTextVariants}
						initial="enter"
						animate="center"
						exit="exit"
						transition={{ duration: 0.1, ease: "easeOut" }}
						className="hero-phrase py-4 sm:py-8 md:py-10 xl:py-10 text-4xl sm:text-5xl md:text-7xl xl:text-8xl">
							<span className='mr-8'>
								{heroTextPhrases[index][0]}	
							</span>
							<span>
								{heroTextPhrases[index][1]}
							</span>
						</motion.span>
					</AnimatePresence>
				</motion.span>

				<motion.span 
				variants={fadeUpVariants} 
				className="block">
					with <span className="font-bold text-primary">ByteFight.</span>
				</motion.span>
			</h1>

			{/* dates */}
			<motion.p
			className="text-xl sm:text-2xl text-zinc-400 flex items-center mt-12"
			variants={fadeUpVariants}>
				<Link href={DEFAULT_COMPETE_PATH} className="flex items-center gap-2 group-hover:text-primary transition">
					<CalendarDaysIcon />
					<span>CS3600 Competition on Now!</span>
				</Link>
			</motion.p>

			{/* action buttons */}
			<motion.div
			className="flex gap-4 flex-wrap items-center justify-center mt-8"
			variants={fadeUpVariants}>
				<Button text="Register" variant="primary" href="/signup" />
				<Button text="More Info" variant="secondary" href={DEFAULT_COMPETE_PATH} />
			</motion.div>
		</motion.div>
	);
};

interface ButtonProps {
	text: string;
	variant?: "primary" | "secondary"; // Optional, defaults to primary
	href: string;
}

function Button({ text, variant = "primary", href }: ButtonProps) {
	// Dynamic styling based on variant
	const baseClasses =
		"min-w-48 border  w-fit group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-md px-16 text-lg font-semibold duration-200 cursor-pointer";
	const variantClasses =
		variant === "primary"
			? "bg-primary border-border text-primary-foreground"
			: "bg-background border-gold-dark text-secondary-foreground";

	return (
		<a className={`${baseClasses} ${variantClasses}`} href={href}>
			<div className="translate-x-0 opacity-100 transition group-hover:-translate-x-[150%] group-hover:opacity-0">
				{text}
			</div>
			<div className="absolute translate-x-[150%] opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
				<svg
					width="18"
					height="18"
					viewBox="0 0 15 15"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="h-7 w-7"
				>
					<path
						d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
						fill="currentColor"
						fillRule="evenodd"
						clipRule="evenodd"
					></path>
				</svg>
			</div>
		</a>
	);
};