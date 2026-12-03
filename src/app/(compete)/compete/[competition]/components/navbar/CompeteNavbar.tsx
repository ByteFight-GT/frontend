"use server";

import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/api/get";
import { Badge, ProfileDropdown } from "@/components";
import { NotificationsDropdown } from "@/components/Notifications";
import { CompetitionSelector } from "./CompetitionSelector";
import { SidebarToggleButton } from "./SidebarToggleButton";
import { IconBrandDiscordFilled, IconBrandInstagram } from "@tabler/icons-react";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";
import { type CompeteNavbarProps } from "./CompeteNavbarWrapper";
import { CompetitionDeadlineCountdown } from "./CompetitionDeadlineCountdown";


export async function CompeteNavbar(props: CompeteNavbarProps) {
  const userSession = await getSession();

  return (
    <header className="compete-navbar-container p-2 pl-4 hidden lg:flex">
      <nav className="flex w-full items-center gap-4 text-xl">
        <SidebarToggleButton />
        <Link
          className="flex items-center gap-x-2 font-bold text-primary transition duration-100 hover:brightness-200"
          href="/home"
        >
          <Image src="/logo.png" alt="ByteFight Logo" width={24} height={24} />
          ByteFight
        </Link>

        <CompetitionSelector competition={props.competition} competitionOptions={props.competitionOptions} />

        {!props.competition.active && (
          <Badge variant="secondary">
            Inactive
          </Badge>
        )}
        {!props.competition.allowNewSubmission && (
          <Badge variant="secondary">
            Submissions Closed
          </Badge>
        )}
        {props.competition.internal && (
          <Badge variant="complementary">
            Internal Only
          </Badge>
        )}

        <div className="hidden items-center gap-2 text-muted-foreground lg:flex ml-auto">
          {props.competition.slug === "cs6601_fa2026" && (
            <CompetitionDeadlineCountdown />
          )}
          <Link className="mr-1" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <IconBrandInstagram className="w-6 h-6 cursor-pointer hover:text-primary transition" />
          </Link>

          <Link className="mr-1" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
            <IconBrandDiscordFilled className="w-6 h-6 cursor-pointer hover:text-primary transition" />
          </Link>
          {userSession.isAuthenticated && <NotificationsDropdown />}
          <ProfileDropdown session={userSession} />
        </div>
      </nav>
    </header>
  );
}