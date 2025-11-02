'use client';

import React from 'react';
import { AnimatePresence, motion } from "framer-motion";
import { IconCalendarWeekFilled } from "@tabler/icons-react";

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

const HERO_PHRASE_SWITCH_INTERVAL = 4000; // 4 seconds
const heroTextPhrases = [
  "algo knowledge",
  "AI skills",
	"problem solving",
	"game theory",
	"coding mastery",
	"strategic mind",
  "game sense",
	"programmer aura",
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
			className="flex flex-col justify-center items-center gap-4"
			variants={fadeUpContainer}
			initial="hidden"
			animate="visible"
		>
			{/* Heading */}
			<h1 className="
			text-3xl sm:text-4xl md:text-6xl xl:text-7xl
			text-foreground z-10 leading-normal text-center flex flex-col gap-1 md:gap-2 lg:gap-4 xl:mt-2">
				<motion.span 
				variants={fadeUpVariants} 
				className="block">
					Level up your
				</motion.span>

				<AnimatePresence mode="wait">
					<motion.span
					key={heroTextPhrases[index]}
					variants={heroTextVariants}
					initial="enter"
					animate="center"
					exit="exit"
					transition={{ duration: 0.1, ease: "easeOut" }}
					className="hero-phrase text-4xl sm:text-5xl md:text-7xl xl:text-8xl">
						{heroTextPhrases[index]}
					</motion.span>
				</AnimatePresence>

				<motion.span 
				variants={fadeUpVariants} 
				className="block">
					with <span className="font-bold text-primary">ByteFight.</span>
				</motion.span>
			</h1>

			{/* Date */}
			<motion.p
				className="text-xl sm:text-2xl text-zinc-400 flex items-center mt-6"
				variants={fadeUpVariants}
			>
				<IconCalendarWeekFilled className="mr-2" size={36} /> 2026 Coming Soon!
			</motion.p>

			{/* Buttons */}
			<motion.div
				className="flex gap-4 mt-12 flex-col sm:flex-row items-center sm:items-start justify-items-stretch"
				variants={fadeUpVariants}
			>
				<Button text="Register" variant="primary" href="/signup" />
				<Button text="More Info" variant="secondary" href="/competitions/Snake" />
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
		"min-w-48 border border-border w-fit group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-md px-16 text-lg font-semibold duration-200 cursor-pointer";
	const variantClasses =
		variant === "primary"
			? "bg-primary text-primary-foreground"
			: "bg-background text-secondary-foreground";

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