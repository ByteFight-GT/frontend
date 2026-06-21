'use client';

import { useState } from "react";
import Link from "next/link";
import { SessionInfo } from "@/api/get";
import { MenuIcon, XIcon } from "lucide-react";
import { signout } from "@/app/(default-nav)/(auth-pages)/actions";
import { toast } from "sonner";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";


const loggedOutMobileNav = [
	{ label: 'Home', href: '/home' },
	{ label: 'Compete', href: DEFAULT_COMPETE_PATH },
	// { label: 'Leaderboard', href: '/leaderboard' },
	// { label: "Schedule", href: "/schedule" },
	{ label: "Devs", href: "/devs" },
	{ label: "Past Years", href: "/past_years" },
	{ label: "FAQ", href: "/faq" },
	{ label: 'Feature Request', href: 'https://discord.gg/QCndpT7tjv' },
	{ label: 'Instagram', href: 'https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr' },
	{ label: 'Discord', href: 'https://discord.gg/uakrHEcAaN' },
	{ label: 'Login', href: '/login' },
	{ label: 'Signup', href: '/signup' },
];

const loggedInMobileNav = [
	{ label: 'Home', href: '/home' },
	{ label: 'Compete', href: DEFAULT_COMPETE_PATH },
	// { label: 'Leaderboard', href: '/leaderboard' },
	// { label: "Schedule", href: "/schedule" },
	{ label: "Devs", href: "/devs" },
	{ label: "Past Years", href: "/past_years" },
	{ label: "FAQ", href: "/faq" },
	{ label: 'Feature Request', href: 'https://discord.gg/QCndpT7tjv' },
	{ label: 'Instagram', href: 'https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr' },
	{ label: 'Discord', href: 'https://discord.gg/uakrHEcAaN' },
	{ label: 'Profile', href: '/profile' },
	// { label: 'Team', href: '/team' },
	// { label: 'Find Team', href: '/team-management' },
];

interface MobileMenuProps {
	session: SessionInfo;
}

export function MobileMenu({ session }: MobileMenuProps) {

	const [menuOpen, setMenuOpen] = useState(false);

	function toggleMobileMenu() {
		setMenuOpen(!menuOpen);
	}

	const navItems = session.isAuthenticated ? loggedInMobileNav : loggedOutMobileNav;

	return (
		<>
			<button
				onClick={toggleMobileMenu}
				className="xl:hidden bg-transparent text-[1.1em] border-0 hover:text-primary transition duration-100 hover:cursor-pointer">
				<MenuIcon />
			</button>
			<div
				className={`fixed top-0 bottom-0 z-[999] transition-all duration-500 w-full
    ${menuOpen
						? 'left-0 opacity-100 pointer-events-auto'
						: '-left-full opacity-0 pointer-events-none'}`}
			>
				<ul className="w-full py-8 box-border h-screen flex flex-col gap-6 text-foreground items-center bg-zinc-900 overflow-y-auto">
					{navItems.map(({ label, href }, index) => (
						<li key={index} className="relative group">
							<Link
								href={href}
								onClick={() => setMenuOpen(false)}
								className="text-xl uppercase tracking-wider hover:text-primary transition duration-300">
								{label}
							</Link>
						</li>
					))}
					{session.isAuthenticated && (
						<li onClick={async () => {
							await signout();
							toast.info("Signed out");
						}}>
							<Link
								href="/login"
								className="text-xl uppercase tracking-wider hover:text-primary transition duration-300 text-destructive-foreground">
								Log out
							</Link>
						</li>
					)}
				</ul>
				<button className="absolute text-2xl top-4 right-4 text-secondary-foreground hover:text-primary transition-colors hover:cursor-pointer" onClick={() => { setMenuOpen(false) }}>
					<XIcon />
				</button>
			</div>
		</>

	)
}