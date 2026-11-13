"use server";

import Link from "next/link";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import { MobileMenu, NotificationBell, ProfileDropdown, UrgentBanner } from "@/components";
import { getSession } from "@/api/get";
import { cn } from "@/utils/shadcn";
import type { ComponentPropsWithoutRef } from "react";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";
import Image from "next/image";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";

const navItems = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Compete", href: DEFAULT_COMPETE_PATH },
  { label: "Past Years", href: "/past_years" },
];

type NavbarProps = ComponentPropsWithoutRef<"div"> & {
  /** For pages where the navbar floats over full-screen content (e.g. tournament brackets). */
  hideUrgentBanner?: boolean;
};

/** sitewide top navbar. specify onLandingPage for stronger colors/styling that look better on the front page. */
export default async function Navbar({ className, hideUrgentBanner = false, ...props }: NavbarProps) {
  const userSession = await getSession();

  return (
    // relative z-50 matches the header's own z-50, so the navbar sits at the same level on the
    // page as before while the banner can be layered against the header inside it.
    <div className={cn("relative z-50 flex flex-col", className)} {...props}>
      {!hideUrgentBanner && (
        // Desktop: above the navbar, layered over the header's glow shadow.
        // Phones: below the navbar and under the header, because the mobile menu opens from the
        // header's position and has to cover the banner.
        <UrgentBanner
          isAuthenticated={userSession.isAuthenticated}
          userId={userSession.user?.uuid}
          className="relative z-0 order-last mt-2 lg:z-[51] lg:order-first lg:mt-0 lg:mb-2 w-[95%] lg:w-[90%] mx-auto"
        />
      )}
      <header
      className={`
        bg-background/90 landing-navbar-shadow
        border z-50 flex items-center rounded-xl backdrop-blur-md border-gold-gradient text-xl px-4 lg:px-2 py-4 lg:py-2 w-[95%] lg:w-[90%] mx-auto
			`}
      >
        <nav className="flex items-center justify-between w-full">

          <Link
          className="flex items-center gap-x-2 hover:brightness-200 font-bold transition duration-100 text-primary lg:px-4"
          href="/home">
            <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
            ByteFight
          </Link>

          <ul className="lg:flex lg:gap-x-2 xl:gap-x-4 items-center justify-center hidden">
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

          <div className="items-center gap-4 text-muted-foreground lg:flex hidden">
            <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </Link>

            <Link href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
              <IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </Link>
            {userSession.isAuthenticated && <NotificationBell userId={userSession.user?.uuid} />}
            <ProfileDropdown session={userSession} />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            {userSession.isAuthenticated && (
              <NotificationBell userId={userSession.user?.uuid} triggerClassName="bg-transparent hover:bg-transparent hover:text-primary" />
            )}
            <MobileMenu session={userSession} />
          </div>
        </nav>
      </header>
    </div>
  );
}
