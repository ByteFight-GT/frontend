'use server';

import Link from "next/link";
import { IconBrandDiscordFilled, IconBrandInstagram } from "@tabler/icons-react";
import MobileMenu from '@/components/mobile-menu';
import ProfileDropdown from "./profile-dropdown";
import { createClient } from '@/utils/server';
import { getSession } from "@/api/get";

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Compete', href: '/competitions/Snake' },
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Request Form', href: 'https://forms.gle/JTSxyVFMk5QNK1FS6' },
];

export default async function Navbar() {

    const supabase = await createClient();
    const userSession = await getSession();

    const {
        data: { session },
    } = await supabase.auth.getSession();

    return (
        <header className="bg-zinc-900 border-zinc-800 border-2 shadow-2xl z-50 max-h-16 sm:max-h-20 flex items-center rounded-xl m-6 mb-12 lg:mb-16 xl:mb-20 pr-2 pl-4 w-[90%] mx-auto">
            <nav className="flex items-center justify-between w-full">

                <a className="hover:text-zinc-50 text-xl font-bold transition duration-300 text-amber-400 hover:cursor-pointer px-2 py-4" href="/">ByteFight</a>

                <ul className="lg:flex gap-x-4 text-zinc-50 items-center justify-center hidden">
                    {navItems.map(({ label, href }, index) => (
                        <Link
                            key={index}
                            href={href}
                            className="text-sm uppercase font-medium tracking-wider transition duration-300 hover:text-amber-400 p-5"
                        >
                            {label}
                        </Link>
                    ))}
                </ul>

                <div className="items-center gap-4 text-zinc-400 lg:flex hidden">
                    <a href="https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr" target="_blank" rel="noopener noreferrer">
                        <IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-amber-400 transition" />
                    </a>

                    <a href="https://discord.gg/uakrHEcAaN" target="_blank" rel="noopener noreferrer">
                        <IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-amber-400 transition" />
                    </a>
                    <ProfileDropdown session={userSession} />
                </div>

                <MobileMenu session={session} />
            </nav>
        </header>
    );
}