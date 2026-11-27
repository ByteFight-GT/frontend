"use client";

import React from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import {
  CalendarIcon,
  ChartNoAxesCombinedIcon,
  HomeIcon,
  TrophyIcon,
  UploadIcon,
  UsersRoundIcon,
  TimerIcon,
  UserIcon,
  InfoIcon,
  BookOpenIcon,
  ScaleIcon,
  ArrowLeftIcon,
} from "lucide-react";
import { IconBrandDiscordFilled, IconBrandInstagram } from "@tabler/icons-react";
import { SessionInfo } from "@/api/get";
import { ProfileDropdown, Tooltipped } from "@/components";
import type { SelfTeamDto, TeamStatsDto } from "@/api/model";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";
import { useCompetition } from "../CompetitionProvider";
import { RankedMatchTimer } from "./RankedMatchTimer";
import { SidebarMyTeamCard } from "./SidebarMyTeamCard";

const LINKS = {
  general: [
    { href: "", name: "Overview", icon: <HomeIcon /> },
    { href: "leaderboard", name: "Leaderboard", icon: <ChartNoAxesCombinedIcon /> },
    { href: "resources", name: "Resources", icon: <InfoIcon /> },
    { href: "quick-start", name: "Quick Start", icon: <BookOpenIcon /> },
    { href: "schedule", name: "Schedule", icon: <CalendarIcon /> },
    { href: "tournaments", name: "Tournaments", icon: <TrophyIcon /> },
    { href: "queue", name: "Match Queue", icon: <TimerIcon /> },
    { href: "code-of-conduct", name: "Code of Conduct", icon: <ScaleIcon /> },
  ],
  hasTeam: [
    { href: "team", name: "My Team", icon: <UsersRoundIcon /> },
    { href: "submissions", name: "Submissions", icon: <UploadIcon /> },
  ],
  bottom: [
    { href: "/home", tooltip: "ByteFight Home", icon: <ArrowLeftIcon />, newTab: false },
    { href: INSTAGRAM_URL, tooltip: "ByteFight Instagram", icon: <IconBrandInstagram className="w-5 h-5" />, newTab: true },
    { href: DISCORD_INVITE_URL, tooltip: "Join Discord Server", icon: <IconBrandDiscordFilled className="w-5 h-5" />, newTab: true },
  ],
};

export type CompeteSidebarListProps = {
  session: SessionInfo;
  myTeam: SelfTeamDto | null;
  myTeamStats: TeamStatsDto | null;
  collapsed: boolean;
};

export function CompeteSidebarList({
  session,
  myTeam,
  myTeamStats,
  collapsed,
}: CompeteSidebarListProps) {
  const competitionSlug = useCompetition().competition.slug;
  const segment = useSelectedLayoutSegment();

  return (
    <div className="compete-sidebar">
      {LINKS.general.map((link) => (
        <CompeteSidebarLink
          key={link.href}
          href={`/compete/${competitionSlug}/${link.href}`}
          name={link.name}
          icon={link.icon}
          active={(segment ?? "") === link.href}
          collapsed={collapsed}
        />
      ))}

      <hr className="my-2" />

      {session.isAuthenticated ? (
        myTeam ? (
          LINKS.hasTeam.map((link) => (
            <CompeteSidebarLink
              key={link.href}
              href={`/compete/${competitionSlug}/${link.href}`}
              name={link.name}
              icon={link.icon}
              active={(segment ?? "") === link.href}
              collapsed={collapsed}
            />
          ))
        ) : (
          <CompeteSidebarLink
            href={`/compete/${competitionSlug}/join-team`}
            name="Create/Join Team"
            icon={<UserIcon />}
            active={false}
            collapsed={collapsed}
          />
        )
      ) : (
        <CompeteSidebarLink
          href="/login"
          name="Log in to play!"
          icon={<UserIcon />}
          active={false}
          collapsed={collapsed}
        />
      )}

      {myTeam && myTeamStats && (
        <div className={`compete-sidebar-collapsible ${collapsed ? "collapsed" : ""}`} inert={collapsed}>
          <div>
            <hr className="my-2" />
            <SidebarMyTeamCard team={myTeam} teamStats={myTeamStats} />
          </div>
        </div>
      )}

      <div className={`compete-sidebar-collapsible ${collapsed ? "collapsed" : ""}`} inert={collapsed}>
        <div>
          <hr className="my-2" />
          <RankedMatchTimer competitionSlug={competitionSlug} />
        </div>
      </div>

      <hr className="mt-auto my-2" />
      <div className="flex flex-wrap items-center justify-center text-muted-foreground">
        {LINKS.bottom.map((link) => (
          <CompeteSidebarBottomLink
            key={link.tooltip}
            href={link.href}
            newTab={link.newTab}
            tooltip={link.tooltip}
            icon={link.icon}
            collapsed={collapsed}
          />
        ))}
        <Tooltipped
          variant="secondary"
          tooltip="User Menu"
          side={collapsed ? "right" : "top"}
          delayDuration={100}
        >
          <ProfileDropdown session={session} className="h-9 w-9 rounded-none" />
        </Tooltipped>
      </div>
    </div>
  );
}

function CompeteSidebarLink({
  href,
  name,
  icon,
  active,
  collapsed,
}: {
  href: string;
  name: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Tooltipped
      variant="secondary"
      side="right"
      delayDuration={100}
      tooltip={collapsed ? name : undefined}
    >
      <Link
        href={href}
        className={`compete-sidebar-link ${active ? "active" : ""} ${collapsed ? "collapsed" : ""}`}
      >
        <span className="icon">{icon}</span>
        <span className="label">{name}</span>
      </Link>
    </Tooltipped>
  );
}

function CompeteSidebarBottomLink({
  href,
  newTab,
  tooltip,
  icon,
  collapsed,
}: {
  href: string;
  newTab: boolean;
  tooltip: string;
  icon: React.ReactNode;
  collapsed: boolean;
}) {
  return (
    <Tooltipped
      variant="secondary"
      side={collapsed ? "right" : "top"}
      delayDuration={100}
      tooltip={tooltip}
    >
      <Link
        className="compete-sidebar-link"
        href={href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
        aria-label={tooltip}
      >
        {icon}
      </Link>
    </Tooltipped>
  );
}
