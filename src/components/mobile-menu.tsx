'use client';

import { useState } from "react";
import Link from "next/link";
import { IconX, IconMenu2 } from "@tabler/icons-react";


const loggedOutMobileNav = [
    { label: 'Home', href: '/' },
    { label: 'Compete', href: '/competitions/Snake' },
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Request Form', href: 'https://forms.gle/JTSxyVFMk5QNK1FS6' },
    { label: 'Instagram', href: 'https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr' },
    { label: 'Discord', href: 'https://discord.gg/uakrHEcAaN' },
    { label: 'Login', href: '/login' },
    { label: 'Signup', href: '/signup' },
];

const loggedInMobileNav = [
    { label: 'Home', href: '/' },
    { label: 'Compete', href: '/competitions/Snake' },
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Request Form', href: 'https://forms.gle/JTSxyVFMk5QNK1FS6' },
    { label: 'Instagram', href: 'https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr' },
    { label: 'Discord', href: 'https://discord.gg/uakrHEcAaN' },
    { label: 'Profile', href: '/profile' },
    { label: 'Team', href: '/team' },
    { label: 'Find Team', href: '/team-management' },
];

interface MobileMenuProps {
    session: any;
}

export default function MobileMenu({ session }: MobileMenuProps) {

    const [menuOpen, setMenuOpen] = useState(false);

    function toggleMobileMenu() {
        setMenuOpen(!menuOpen);
    }

    const navItems = session.isAuthenticated ? loggedInMobileNav : loggedOutMobileNav;

    return (
        <>
            <button
                onClick={toggleMobileMenu}
                className="relative lg:hidden m-0 p-5 font-semibold bg-transparent border-0 text-lg uppercase tracking-wider text-zinc-50 hover:text-amber-400 transition duration-300 hover:cursor-pointer flex flex-row items-center gap-1"
            >
                Menu <IconMenu2 className="inline" />
            </button>
            <div className={`fixed top-0 bottom-0 z-[999] sm:hidden transition-all duration-500 w-full ${menuOpen ? 'left-0 opacity-100' : '-left-full opacity-0'}`}>
                <ul className="w-full h-full flex flex-col gap-6 text-zinc-50 items-center bg-zinc-900 overflow-y-auto max-h-screen py-16">
                    {navItems.map(({ label, href }, index) => (
                        <li key={index} className="relative group">
                            <Link
                                href={href}
                                className="text-xl uppercase tracking-wider hover:text-amber-400 transition duration-300"
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <button className="absolute top-4 right-4 text-zinc-300 hover:text-amber-400 transition-colors hover:cursor-pointer" onClick={() => { setMenuOpen(false) }}>
                    <IconX size={48} />
                </button>
            </div>
        </>

    )
}