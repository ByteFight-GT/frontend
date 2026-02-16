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
  ChevronsLeft,
  ChevronsRight,
  TimerIcon,
  UserIcon,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import React, { useState, useEffect } from "react";
import { SessionInfo } from "@/api/get";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@radix-ui/react-select";
import { useRouter } from "next/navigation";
import { useCompetition } from "./CompetitionProvider";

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
  setCollapsed: (collapsed: boolean) => void;
  session: SessionInfo;
};

export const SCPSidebar = ({
  competitionMap,
  collapsed,
  setCollapsed,
  session,
}: CompetePageSidebarProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

  const { fetchTeam, getTeam, hasTeam, teamIsLoading } = useTeamStore();
  useEffect(() => {
    fetchTeam(competitionSlug); // fetch for this competition
  }, [competitionSlug, fetchTeam]);

  return (
    <div className={`scp-sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="collapse-btn"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronsRight /> : <ChevronsLeft />}
      </button>

      {/* Competition Selector */}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={collapsed ? "Change competition" : undefined}
            className={`
        scp-sidebar-link 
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
          className="bg-black border border-zinc-800 shadow-lg min-w-48"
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
        <SCPSidebarLink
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
            <div className={`scp-sidebar-link ${collapsed ? "collapsed" : ""}`}>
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
              <SCPSidebarLink
                key={link.href}
                href={`/compete/${competitionSlug}/${link.href}`}
                name={link.name}
                icon={link.icon}
                active={(segment ?? "") === link.href}
                collapsed={collapsed}
              />
            ))
          ) : (
            <SCPSidebarLink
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
          <SCPSidebarLink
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

type SCPSidebarLinkProps = {
  href: string;
  name: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
};

const SCPSidebarLink = ({
  href,
  name,
  icon,
  active,
  collapsed,
}: SCPSidebarLinkProps) => {
  return (
    <Link
      href={href}
      className={`scp-sidebar-link ${active ? "active" : ""} ${
        collapsed ? "collapsed" : ""
      }`}
      title={collapsed ? name : undefined}
    >
      <span className="icon">{icon}</span>

      {!collapsed && <span className="label">{name}</span>}
    </Link>
  );
};
