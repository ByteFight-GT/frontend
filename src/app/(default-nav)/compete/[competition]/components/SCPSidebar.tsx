"use client";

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
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import React, { useState } from "react";

const COMPETITION_SIDEBAR_LINKS = [
  { href: "", name: "Overview", icon: <HomeIcon /> },
  { href: "leaderboard", name: "Leaderboard", icon: <ChartNoAxesCombinedIcon /> },
  { href: "resources", name: "Resources", icon: <FileIcon /> },
  { href: "schedule", name: "Schedule", icon: <CalendarIcon /> },
  { href: "results", name: "Results", icon: <TrophyIcon /> },
];

const TEAM_SIDEBAR_LINKS = [
  { href: "myteam", name: "My Team", icon: <UsersRoundIcon /> },
  { href: "submissions", name: "Submissions", icon: <UploadIcon /> },
];

type CompetePageSidebarProps = {
  competition: string;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
};

export const SCPSidebar = ({ competition, collapsed, setCollapsed}: CompetePageSidebarProps) => {
  const segment = useSelectedLayoutSegment();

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

      {collapsed ? 
	  	<Link
          href="/compete"
          className="text-muted-foreground hover:underline text-sm w-fit my-2 mx-2"
        >	
			&larr;
		</Link>  : 
	   (
        <Link
          href="/compete"
          className="text-muted-foreground hover:underline text-sm w-fit my-2 mx-2"
        >
          &larr; All Competitions
        </Link>
      )}

      {COMPETITION_SIDEBAR_LINKS.map(link => (
        <SCPSidebarLink
          key={link.href}
          href={`/compete/${competition}/${link.href}`}
          name={link.name}
          icon={link.icon}
          active={(segment ?? "") === link.href}
          collapsed={collapsed}
        />
      ))}

      <hr className="my-2" />

      {TEAM_SIDEBAR_LINKS.map(link => (
        <SCPSidebarLink
          key={link.href}
          href={`/compete/${competition}/${link.href}`}
          name={link.name}
          icon={link.icon}
          active={(segment ?? "") === link.href}
          collapsed={collapsed}
        />
      ))}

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

	  {
        !collapsed && <span className="label">{name}</span>
      }
      
    </Link>
  );
};

