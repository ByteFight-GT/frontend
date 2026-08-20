"use client";

import {
  CalendarIcon,
  ChartNoAxesCombinedIcon,
  ChevronDown,
  FileIcon,
  HomeIcon,
  SidebarCloseIcon,
  SidebarOpenIcon,
  TimerIcon,
  TrophyIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components";
import { useIsMobile } from "@/hooks/use-mobile";

const PLACEHOLDER_LINKS = [
  { name: "Overview", icon: <HomeIcon /> },
  { name: "Leaderboard", icon: <ChartNoAxesCombinedIcon /> },
  { name: "Resources", icon: <FileIcon /> },
  { name: "Schedule", icon: <CalendarIcon /> },
  { name: "Results", icon: <TrophyIcon /> },
  { name: "Match Queue", icon: <TimerIcon /> },
];

type CompeteEmptyStateProps = {
  /** Any competitions that exist but are not active, keyed by slug. */
  competitionMap: Record<string, string>;
};

export function CompeteEmptyState({ competitionMap }: CompeteEmptyStateProps) {
  const isMobile = useIsMobile();
  const hasCompetitions = Object.keys(competitionMap).length > 0;

  return (
    <div className={isMobile ? "compete-container-mobile" : "compete-container"}>
      {isMobile ? (
        <CompetitionPicker
          competitionMap={competitionMap}
          hasCompetitions={hasCompetitions}
        />
      ) : (
        <PlaceholderSidebar
          competitionMap={competitionMap}
          hasCompetitions={hasCompetitions}
        />
      )}

      <div className="compete-content">
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius2)] border border-dashed border-border p-10 text-center">
          <TrophyIcon className="h-10 w-10 text-muted-foreground" />
          <h2 className="text-2xl font-bold">No active competition available</h2>
          <p className="max-w-md text-muted-foreground">
            {hasCompetitions
              ? "There are no active competitions right now. You can still browse past competitions from the selector."
              : "There are no competitions running right now. Check back soon — new competitions are announced on the home page."}
          </p>
        </div>
      </div>
    </div>
  );
}

type PickerProps = {
  competitionMap: Record<string, string>;
  hasCompetitions: boolean;
};

function CompetitionPicker({ competitionMap, hasCompetitions }: PickerProps) {
  const router = useRouter();

  return (
    <div className="compete-mobile-header">
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={!hasCompetitions}>
          <Button variant="outline" className="w-full" type="button">
            No competition
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="bottom"
          align="center"
          className="shadow-lg min-w-48"
        >
          <p className="text-sm text-center text-muted-foreground pb-2 mb-2 border-b">
            Switch Competition
          </p>
          {Object.entries(competitionMap).map(([slug, name]) => (
            <DropdownMenuItem
              key={slug}
              onClick={() => router.push(`/compete/${slug}`)}
            >
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function PlaceholderSidebar({ competitionMap, hasCompetitions }: PickerProps) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`compete-sidebar ${collapsed ? "collapsed" : ""}`}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed((prev) => !prev)}
      >
        {collapsed ? <SidebarOpenIcon /> : <SidebarCloseIcon />}
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={!hasCompetitions}>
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
              <TrophyIcon className="w-5 h-5 shrink-0 !text-primary" />
            </span>

            {!collapsed && (
              <span className="label truncate">Select Competition</span>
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
            >
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {PLACEHOLDER_LINKS.map((link) => (
        <div
          key={link.name}
          className="compete-sidebar-link opacity-40"
          title={collapsed ? link.name : undefined}
        >
          <span className="icon">{link.icon}</span>
          {!collapsed && <span className="label">{link.name}</span>}
        </div>
      ))}
    </div>
  );
}
