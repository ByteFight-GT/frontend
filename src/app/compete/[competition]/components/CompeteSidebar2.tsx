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
  ArrowLeftIcon,
} from "lucide-react";
import { SessionInfo } from "@/api/get";
import { Tooltipped } from "@/components";
import { useCompetition } from "./CompetitionProvider";
import { useSidebarState } from "./SidebarState";
import { RankedMatchTimer } from "./RankedMatchTimer";
import { SelfTeamDto, TeamStatsDto } from "@/api/model";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import { DISCORD_INVITE_URL, INSTAGRAM_URL } from "@/constants";
import { SidebarMyTeamCard } from "./SidebarMyTeamCard";


const GENERAL_SIDEBAR_LINKS = [
  { href: "", name: "Overview", icon: <HomeIcon /> },
  {
    href: "leaderboard",
    name: "Leaderboard",
    icon: <ChartNoAxesCombinedIcon />,
  },
  { href: "resources", name: "Resources", icon: <InfoIcon /> },
  { href: "schedule", name: "Schedule", icon: <CalendarIcon /> },
  { href: "results", name: "Tournaments", icon: <TrophyIcon /> },
  { href: "queue", name: "Match Queue", icon: <TimerIcon /> },
];

const COMPETITOR_SIDEBAR_LINKS = [
  { href: "team", name: "My Team", icon: <UsersRoundIcon /> },
  { href: "submissions", name: "Submissions", icon: <UploadIcon /> },
];

type CompetePageSidebarProps = {
  session: SessionInfo;

  // if authed, show these
  myTeam: SelfTeamDto | null;
  myTeamStats: TeamStatsDto | null;
  teamFetchError: boolean; // if error while fetching either of the above.
};
export const CompeteSidebar2 = (props: CompetePageSidebarProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const segment = useSelectedLayoutSegment();

  const { collapsed } = useSidebarState();

  return (
    <div className={`compete-sidebar ${collapsed? "collapsed" : ""}`}>
      {GENERAL_SIDEBAR_LINKS.map((link) => (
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

      {props.session.isAuthenticated ? (
        props.myTeam? (
          <>
            {COMPETITOR_SIDEBAR_LINKS.map((link) => (
              <CompeteSidebarLink
                key={link.href}
                href={`/compete/${competitionSlug}/${link.href}`}
                name={link.name}
                icon={link.icon}
                active={(segment ?? "") === link.href}
                collapsed={collapsed}
              />
            ))}
            {props.myTeamStats && (
              <>
                <hr className="my-2" /> 
                <SidebarMyTeamCard
                  team={props.myTeam}
                  teamStats={props.myTeamStats}
                />
              </>
            )}
          </>
        ) : (
          <CompeteSidebarLink
            key={"join"}
            href={`/compete/${competitionSlug}/join-team`}
            name={"Create/Join Team"}
            icon={<UserIcon />}
            active={false}
            collapsed={collapsed}
          />
        )
      ) : (
        <>
          <CompeteSidebarLink
            key={"login"}
            href={`/login`}
            name={"Log in to play!"}
            icon={<UserIcon />}
            active={false}
            collapsed={collapsed}
          />
        </>
      )}

      {!collapsed && (
        <>
          <hr className="my-2" />
          <RankedMatchTimer competitionSlug={competitionSlug} />
        </>
      )}

      <div className="mt-auto flex items-center text-muted-foreground justify-center gap-4 text-xl">
        <Tooltipped variant="secondary" side="top" delayDuration={100} tooltip="ByteFight Home">
          <Link href="/home" aria-label="Home"><ArrowLeftIcon /></Link>
        </Tooltipped>
        <Tooltipped variant="secondary" side="top" delayDuration={100} tooltip="ByteFight Instagram">
          <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <IconBrandInstagram />
          </Link>
        </Tooltipped>
        <Tooltipped variant="secondary" side="top" delayDuration={100} tooltip="Join Discord Server">
          <Link href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" aria-label="Discord">
            <IconBrandDiscordFilled />
          </Link>
        </Tooltipped>
      </div>
    </div>
  );
};


type CompeteSidebarLinkProps = {
  href: string;
  name: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
};
const CompeteSidebarLink = (props: CompeteSidebarLinkProps) => {

  const activeClass = props.active ? "active" : "";
  const collapsedClass = props.collapsed ? "collapsed" : "";

  return (
    <Tooltipped
    variant="outline"
    side="right"
    delayDuration={100}
    tooltip={props.collapsed ? props.name : undefined}>
      <Link
      href={props.href}
      className={`compete-sidebar-link ${activeClass} ${collapsedClass}`}>
        <span className="icon">{props.icon}</span>
        {!props.collapsed && <span className="label">{props.name}</span>}
      </Link>
    </Tooltipped>
  );
};
