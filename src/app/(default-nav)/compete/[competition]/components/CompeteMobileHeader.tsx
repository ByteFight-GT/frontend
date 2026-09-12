"use client";

import {
  CalendarIcon,
  ChartNoAxesCombinedIcon,
  FileIcon,
  HomeIcon,
  TrophyIcon,
  UploadIcon,
  UsersRoundIcon,
  ChevronDown,
  TimerIcon,
  UserIcon,
  SearchIcon,
} from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import React, { useEffect } from "react";
import { SessionInfo } from "@/api/get";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { useRouter } from "next/navigation";
import { useCompetition } from "./CompetitionProvider";
import {
  splitCompetitionOptions,
  type CompetitionOption,
} from "../../competitionOptions";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components";

const GENERAL_SIDEBAR_LINKS = {
  "Overview": { href: "", icon: <HomeIcon /> },
  "Leaderboard": { href: "leaderboard", icon: <ChartNoAxesCombinedIcon /> },
  "Resources": { href: "resources", icon: <FileIcon /> },
  "Schedule": { href: "schedule", icon: <CalendarIcon /> },
  "Results": { href: "results", icon: <TrophyIcon /> },
  "Queue": { href: "queue", icon: <TimerIcon /> },
  "Find a Team": { href: "search-team", icon: <SearchIcon /> },
};

const COMPETITOR_SIDEBAR_LINKS = {
  "My Team": { href: "team", icon: <UsersRoundIcon /> },
  "Submissions": { href: "submissions", icon: <UploadIcon /> },
};

type CompeteMobileHeaderProps = {
  competitionOptions: CompetitionOption[];
  session: SessionInfo;
};

export const CompeteMobileHeader = ({
  competitionOptions,
  session,
}: CompeteMobileHeaderProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

  const { activeOptions, pastOptions, internalOptions } =
    splitCompetitionOptions(competitionOptions);

  const { fetchTeam, hasTeam, teamIsLoading } = useTeamStore();
  useEffect(() => {
    fetchTeam(competitionSlug);
  }, [competitionSlug, fetchTeam]);

  // Get current page name
  const currentLink = Object.entries({
    ...GENERAL_SIDEBAR_LINKS,
    ...COMPETITOR_SIDEBAR_LINKS,
    "Join Team": { href: "join-team", icon: <UserIcon /> } // special case
  }).find(
    ([, item]) => (segment ?? "") === item.href
  )?.[0];
  
  const currentPage = currentLink || "Overview";

  return (
    <div className="compete-mobile-header">

      {/* competitoin selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full" type="button">
            {competition.name}
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
        side="bottom"
        align="center"
        className="shadow-lg min-w-48">
          <p className="text-sm text-center text-muted-foreground pb-2 mb-2 border-b">
            Switch Competition
          </p>
          {activeOptions.map((option) => (
            <CompetitionMenuItem
              key={option.slug}
              option={option}
              current={option.slug === competitionSlug}
              onSelect={() => router.push(`/compete/${option.slug}`)}
            />
          ))}

          <CompetitionMenuGroup
            label="Past Competitions"
            options={pastOptions}
            currentSlug={competitionSlug}
            onSelect={(slug) => router.push(`/compete/${slug}`)}
          />

          <CompetitionMenuGroup
            label="Internal"
            options={internalOptions}
            currentSlug={competitionSlug}
            onSelect={(slug) => router.push(`/compete/${slug}`)}
          />
        </DropdownMenuContent>
      </DropdownMenu>

      {/* page selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" className="w-full border-primary" type="button">
            {GENERAL_SIDEBAR_LINKS[currentPage]?.icon}
            {currentPage}
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
        side="bottom"
        align="center"
        className="shadow-lg min-w-48">
          <p className="text-sm text-center text-muted-foreground pb-2 mb-2 border-b">
            Navigate
          </p>

          {Object.entries(GENERAL_SIDEBAR_LINKS).map(([name, item]) => {
            const isSelected = (segment ?? "") === item.href;
            return (
              <DropdownMenuItem
              key={item.href}
              onClick={() => router.push(`/compete/${competitionSlug}/${item.href}`)}
              className={isSelected ? "text-primary font-semibold" : ""}>
                <span className={isSelected? "text-primary" : "text-muted-foreground"}>{item.icon}</span>
                {name}
              </DropdownMenuItem>
            )
          })}

          {/* Authenticated Links */}
          {session.isAuthenticated && (
            <div>
              <p className="text-sm text-center text-muted-foreground py-2 mb-2 border-b">
                Account
              </p>

              {teamIsLoading ? (
                <div className="text-xs text-muted-foreground py-2">Loading...</div>
              ) : hasTeam(competitionSlug) ? (
                Object.entries(COMPETITOR_SIDEBAR_LINKS).map(([name, item]) => {
                  const isSelected = (segment ?? "") === item.href;
                  return (
                    <DropdownMenuItem
                    key={item.href}
                    onClick={() => router.push(`/compete/${competitionSlug}/${item.href}`)}
                    className={isSelected ? "text-primary font-semibold" : ""}>
                      <span className={isSelected? "text-primary" : "text-muted-foreground"}>{item.icon}</span>
                      {name}
                    </DropdownMenuItem>
                   )
                })
              ) : (
                <DropdownMenuItem
                  onClick={() =>
                    router.push(`/compete/${competitionSlug}/join-team`)
                  }
                >
                  <span className="mr-2">
                    <UserIcon />
                  </span>
                  Create/Join Team
                </DropdownMenuItem>
              )}
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

type CompetitionMenuGroupProps = {
  label: string;
  options: CompetitionOption[];
  currentSlug: string;
  onSelect: (slug: string) => void;
};

/** A labelled group in the competition selector; renders nothing when empty. */
const CompetitionMenuGroup = ({
  label,
  options,
  currentSlug,
  onSelect,
}: CompetitionMenuGroupProps) => {
  if (options.length === 0) {
    return null;
  }

  return (
    <>
      <p className="text-[0.7rem] text-center text-muted-foreground py-2 my-2">
        {label}
      </p>
      {options.map((option) => (
        <CompetitionMenuItem
          key={option.slug}
          option={option}
          current={option.slug === currentSlug}
          onSelect={() => onSelect(option.slug)}
        />
      ))}
    </>
  );
};

type CompetitionMenuItemProps = {
  option: CompetitionOption;
  current: boolean;
  onSelect: () => void;
};

const CompetitionMenuItem = ({
  option,
  current,
  onSelect,
}: CompetitionMenuItemProps) => (
  <DropdownMenuItem
    onClick={onSelect}
    className={current ? "text-primary font-semibold" : ""}
  >
    {option.name}
  </DropdownMenuItem>
);
