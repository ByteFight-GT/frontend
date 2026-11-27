"use server";

import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import { NotificationBell, UrgentBanner } from "../Notifications";
import { getSession } from "@/api/get";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";
import { ProfileDropdown } from "../ProfileDropdown";
import { MobileNavMenu } from "./MobileNavMenu";
import styles from "./Navbar.module.css";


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
    <div className={className} {...props}>
      {!hideUrgentBanner && (
        // Sits above the header (a flex row), not inside it. The mobile menu is fixed with a high
        // z-index, so it still covers the banner when open.
        <UrgentBanner
          isAuthenticated={userSession.isAuthenticated}
          currentUserId={userSession.user?.uuid}
          className="relative z-[51] mb-2 w-[95%] lg:w-[90%] mx-auto"
        />
      )}

      <header className={`${styles["navbar-container"]} border-gold-gradient`}>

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
            {userSession.isAuthenticated && <NotificationBell />}
            <ProfileDropdown session={userSession} />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            {userSession.isAuthenticated && (
              <NotificationBell triggerClassName="bg-transparent hover:bg-transparent hover:text-primary" />
            )}
            <MobileNavMenu session={userSession} />
          </div>
        </nav>
      </header>
    </div>
  );
}
