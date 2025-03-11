'use client';

import { motion } from "framer-motion";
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

export default function Hero() {
    return (
        <motion.div
            className="flex flex-col justify-center items-center gap-4"
            variants={fadeUpContainer}
            initial="hidden"
            animate="visible"
        >
            {/* Heading */}
            <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl xl:text-[5.75rem] text-zinc-50 z-10 leading-normal text-center flex flex-col gap-4 xl:mt-2">
                <motion.span variants={fadeUpVariants} className="block">
                    Level up your
                </motion.span>
                <motion.span
                    className="block font-cursive text-[3.1rem] sm:text-7xl md:text-8xl xl:text-[7.75rem]"
                    variants={fadeUpVariants}
                >
                    algo knowledge
                </motion.span>
                <motion.span variants={fadeUpVariants} className="block">
                    with <span className="font-bold text-amber-400">ByteFight.</span>
                </motion.span>
            </h1>

            {/* Date */}
            <motion.p
                className="text-2xl sm:text-3xl text-zinc-400 flex items-center mt-6"
                variants={fadeUpVariants}
            >
                <IconCalendarWeekFilled className="mr-2" size={36} /> March 10th - April 6th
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
        "min-w-52 w-fit group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-md px-16 text-lg font-semibold text-neutral-950 duration-500 cursor-pointer";
    const variantClasses =
        variant === "primary"
            ? "bg-amber-400 hover:bg-amber-400 text-zinc-950"
            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-50";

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