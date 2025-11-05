"use server";

import Link from "next/link";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import MobileMenu from "@/components/mobile-menu";
import ProfileDropdown from "./profile-dropdown";
import { getSession } from "@/api/get";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Compete", href: "/competitions/Snake" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Schedule", href: "/schedule" },
  { label: "Devs", href: "/devs" },
  { label: "Request Form", href: "https://forms.gle/JTSxyVFMk5QNK1FS6" },
];

/** sitewide top navbar. specify onLandingPage for stronger colors/styling that look better on the front page. */
export default async function Navbar({
  onLandingPage,
}: {
  onLandingPage?: boolean;
}) {
  const userSession = await getSession();

  return (
    <div className="mb-[var(--navbar-bottomMargin)] pt-[var(--navbar-topMargin)]">
      <header
        className={`
			border z-50 flex items-center rounded-xl backdrop-blur-md border-gold-gradient text-xl px-4 lg:px-2 py-4 lg:py-2 w-[95%] lg:w-[90%] mx-auto
			${
        onLandingPage
          ? "bg-background/90 landing-navbar-shadow"
          : "bg-background shadow-2xl"
      }
			`}
      >
        <nav className="flex items-center justify-between w-full">
          <Link
            className="hover:text-foreground font-bold transition duration-300 text-primary hover:cursor-pointer lg:px-4"
            href="/"
          >
            ByteFight
          </Link>

          <ul className="lg:flex gap-x-4 text-foreground items-center justify-center hidden">
            {navItems.map(({ label, href }, index) => (
              <Link
                key={index}
                href={href}
                className="text-sm uppercase font-medium tracking-wider transition duration-300 hover:text-primary px-4"
              >
                {label}
              </Link>
            ))}
          </ul>

          <div className="items-center gap-4 text-zinc-400 lg:flex hidden">
            <Link
              href="https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </Link>

            <Link
              href="https://discord.gg/uakrHEcAaN"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </Link>
            <ProfileDropdown session={userSession} />
          </div>

          <MobileMenu session={userSession} />
        </nav>
      </header>
    </div>
  );
}
