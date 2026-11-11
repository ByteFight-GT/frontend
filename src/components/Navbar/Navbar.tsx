"use server";

import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
  IconUserFilled,
} from "@tabler/icons-react";
import { getSession } from "@/api/get";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";
import { ProfileDropdown } from "../ProfileDropdown";
import { MobileNavMenu } from "./MobileNavMenu";
import styles from "./Navbar.module.css";
import { Button } from "../Button/Button";


const navItems = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Compete", href: DEFAULT_COMPETE_PATH },
  { label: "Past Years", href: "/past_years" },
];

type NavbarProps = ComponentPropsWithoutRef<"div">;

/** sitewide top navbar */
export default async function Navbar(props: NavbarProps) {
  const userSession = await getSession();

  return (
    <div {...props}>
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
            <ProfileDropdown session={userSession} />
          </div>

          <MobileNavMenu session={userSession} />
        </nav>
      </header>
    </div>
  );
}
