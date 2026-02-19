"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import {
  CalendarIcon,
  ChartNoAxesCombinedIcon,
  FileIcon,
  HomeIcon,
  TrophyIcon,
  UploadIcon,
  UsersRoundIcon,
  TimerIcon,
  UserIcon,
  SidebarCloseIcon,
  SidebarOpenIcon,
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import React from "react";
import { SessionInfo } from "@/api/get";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { useRouter } from "next/navigation";
import { useCompetition } from "./CompetitionProvider";
import { Button } from "@/components/ui/button";

const GENERAL_SIDEBAR_LINKS = [
  { href: "", name: "Overview", icon: <HomeIcon /> },
  {
    href: "leaderboard",
    name: "Leaderboard",
    icon: <ChartNoAxesCombinedIcon />,
  },
  { href: "resources", name: "Resources", icon: <FileIcon /> },
  { href: "schedule", name: "Schedule", icon: <CalendarIcon /> },
  { href: "results", name: "Results", icon: <TrophyIcon /> },
  { href: "queue", name: "Match Queue", icon: <TimerIcon /> },
];

const COMPETITOR_SIDEBAR_LINKS = [
  { href: "team", name: "My Team", icon: <UsersRoundIcon /> },
  { href: "submissions", name: "Submissions", icon: <UploadIcon /> },
];

type CompetePageSidebarProps = {
  competitionMap: Record<string, string>;
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  session: SessionInfo;
};

export const CompeteSidebar = ({
  competitionMap,
  collapsed,
  setCollapsed,
  session,
}: CompetePageSidebarProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

  const { fetchTeam, hasTeam, teamIsLoading } = useTeamStore();
  React.useEffect(() => {
    fetchTeam(competitionSlug); // fetch for this competition
  }, [competitionSlug, fetchTeam]);

  return (
    <div className={`compete-sidebar ${collapsed ? "collapsed" : ""}`}>

      <Button variant="ghost" size="iconsm" onClick={() => setCollapsed(prev => !prev)}>
        {collapsed? <SidebarOpenIcon /> : <SidebarCloseIcon />}
      </Button>

      {/* Competition Selector */}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={collapsed ? "Change competition" : undefined}
            className={`
        compete-sidebar-link 
        bg-[rgb(10,10,10)] hover:bg-zinc-900 transition-colors rounded-md flex items-center
        ${collapsed ? "collapsed" : ""}
      `}
          >
            <span className="icon">
              <TrophyIcon className="w-5 h-5 shrink-0 !text-yellow-400" />
            </span>

            {!collapsed && (
              <span className="label truncate">
                {competitionMap[competitionSlug] ?? "Select Competition"}
              </span>
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="right"
          align="start"
          sideOffset={8}
          className="shadow-lg min-w-48"
        >
          {Object.entries(competitionMap).map(([slug, name]) => (
            <DropdownMenuItem
              key={slug}
              onClick={() => router.push(`/compete/${slug}`)}
              className={
                slug === competitionSlug ? "bg-zinc-900 font-semibold" : ""
              }
            >
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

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

      {session.isAuthenticated ? (
        <>
          {teamIsLoading ? (
            // Placeholder while loading
            <div className={`compete-sidebar-link ${collapsed ? "collapsed" : ""}`}>
              <span className="icon">
                <div className="w-5 h-5 bg-zinc-700 rounded animate-pulse" />
              </span>
              {!collapsed && (
                <span className="label">
                  <div className="h-4 bg-zinc-700 rounded animate-pulse w-24" />
                </span>
              )}
            </div>
          ) : hasTeam(competitionSlug) ? (
            COMPETITOR_SIDEBAR_LINKS.map((link) => (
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
              key={"join"}
              href={`/compete/${competitionSlug}/join-team`}
              name={"Create/Join Team"}
              icon={<UserIcon />}
              active={false}
              collapsed={collapsed}
            />
          )}
        </>
      ) : (
        <>
          <CompeteSidebarLink
            key={"login"}
            href={`/login`}
            name={"Login to play!"}
            icon={<UserIcon />}
            active={false}
            collapsed={collapsed}
          />
        </>
      )}

      {!collapsed && (
        <>
          <hr className="my-2" />
          <h2 className="font-semibold mb-2 mx-2">Details</h2>
        </>
      )}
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

const CompeteSidebarLink = ({
  href,
  name,
  icon,
  active,
  collapsed,
}: CompeteSidebarLinkProps) => {
  return (
    <Link
      href={href}
      className={`compete-sidebar-link ${active ? "active" : ""} ${
        collapsed ? "collapsed" : ""
      }`}
      title={collapsed ? name : undefined}
    >
      <span className="icon">{icon}</span>

      {!collapsed && <span className="label">{name}</span>}
    </Link>
  );
};
