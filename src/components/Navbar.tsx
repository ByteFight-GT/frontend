"use server";

import Link from "next/link";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import { MobileMenu, ProfileDropdown } from "@/components";
import { getSession } from "@/api/get";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "/home" },
  { label: "Compete", href: DEFAULT_COMPETE_PATH },
  // { label: "Leaderboard", href: "/leaderboard" },
  // { label: "Schedule", href: "/schedule" },
  { label: "Devs", href: "/devs" },
  { label: "Past Years", href: "/past_years" },
  { label: "FAQ", href: "/faq" },
  { label: "Feature Request", href: "https://discord.gg/QCndpT7tjv" },
];

type NavbarProps = ComponentPropsWithoutRef<"div">;

/** sitewide top navbar. specify onLandingPage for stronger colors/styling that look better on the front page. */
export default async function Navbar({ className, ...props }: NavbarProps) {
  const userSession = await getSession();

  return (
    <div className={cn(className)} {...props}>
      <header
      className={`
        bg-background/90 landing-navbar-shadow
        border z-50 flex items-center rounded-xl backdrop-blur-md border-gold-gradient text-xl px-4 xl:px-2 py-4 xl:py-2 w-[95%] xl:w-[90%] mx-auto
			`}
      >
        <nav className="flex items-center justify-between w-full">

          <Link
          className="flex items-center gap-x-2 hover:brightness-200 font-bold transition duration-100 text-primary xl:px-4"
          href="/home">
            <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
            ByteFight
          </Link>

          <ul className="xl:flex gap-x-4 text-foreground items-center justify-center hidden">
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

          <div className="items-center gap-4 text-muted-foreground xl:flex hidden">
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
