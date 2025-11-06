'use client';

import { SessionInfo } from '@/api/get';
import Link from 'next/link';
import React from 'react';
import MobileMenu from './mobile-menu';

import {
	IconBrandDiscordFilled,
	IconBrandInstagram,
} from "@tabler/icons-react";
import ProfileDropdown from "./profile-dropdown";

const NAV_ITEMS = [
	{ label: "Home", href: "/" },
	{ label: "Compete", href: "/competitions/Snake" },
	{ label: "Leaderboard", href: "/leaderboard" },
	{ label: "Schedule", href: "/schedule" },
	{ label: "Devs", href: "/devs" },
	{ label: "Request Form", href: "https://forms.gle/JTSxyVFMk5QNK1FS6" },
] as const;


type WidescreenMenuProps = {
	session: SessionInfo
};

export const WidescreenMenu = (props: WidescreenMenuProps) => {

	const linkContainerRef = React.useRef<HTMLUListElement>(null);
  const [useHamburger, setUseHamburger] = React.useState(false);

	// scuffed af way to check if links are wrapped. if they are, we switch to hamburger menu
	React.useEffect(() => {
    const checkWrap = () => {
			const el = linkContainerRef.current;
			if (!el) return;

			const children = Array.from(el.children);
			const firstTop = (children[0] as HTMLElement).offsetTop;
			const wrapped = children.some(
				(child) => (child as HTMLElement).offsetTop !== firstTop
			);

			//console.log(`checkWrap: wrapped=${wrapped}`);
			setUseHamburger(wrapped);
		};

    checkWrap();
    window.addEventListener("resize", checkWrap);
    return () => window.removeEventListener("resize", checkWrap);
  }, []);

	return (
		<nav className={`
			flex items-center justify-between w-full overflow-hidden
			${useHamburger?
				'px-4  py-4  w-[95vw]' :
				'px-2 py-2 w-[90vw]'
			}
		`}>
			<Link
				className="hover:text-foreground font-bold transition duration-300 text-primary hover:cursor-pointer lg:px-4"
				href="/">
				ByteFight
			</Link>

			<ul
				ref={linkContainerRef}
				style={{visibility: useHamburger? 'hidden' : 'visible'}}
				className="flex flex-1 min-w-0 gap-x-4 text-foreground items-center justify-center">
				{NAV_ITEMS.map(({ label, href }, index) => (
					<Link
						key={index}
						href={href}
						className="text-sm uppercase font-medium tracking-wider transition duration-300 hover:text-primary px-4">
						{label}
					</Link>
				))}
			</ul>

			<div 
			style={{visibility: useHamburger? 'hidden' : 'visible'}}
			className="items-center gap-4 text-zinc-400 lg:flex hidden">
				<Link
				href="https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr"
				target="_blank"
				rel="noopener noreferrer">
					<IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-primary transition" />
				</Link>

				<Link
				href="https://discord.gg/uakrHEcAaN"
				target="_blank"
				rel="noopener noreferrer">
					<IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-primary transition" />
				</Link>

				<ProfileDropdown session={props.session} />
			</div>

			<MobileMenu visible={useHamburger} session={props.session} />
		</nav>
	);
};
