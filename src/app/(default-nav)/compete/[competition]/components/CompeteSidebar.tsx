"use client";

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
  SearchIcon,
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import React from "react";
import useSWR from "swr";
import * as cronParser from "cron-parser";
import { toast } from "sonner";
import { SessionInfo } from "@/api/get";
import { getLaddersByCompetition } from "@/api/bytefight";
import type { PublicLadderDto } from "@/api/model";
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
  { href: "search-team", name: "Find a Team", icon: <SearchIcon /> },
];

const COMPETITOR_SIDEBAR_LINKS = [
  { href: "team", name: "My Team", icon: <UsersRoundIcon /> },
  { href: "submissions", name: "Submissions", icon: <UploadIcon /> },
];

const RANKED_LADDER_SLUG = "ranked";
const COUNTDOWN_TICK_MS = 1000;
const TOAST_COOLDOWN_MS = 30_000;

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getRankedLadder(
  ladders: PublicLadderDto[] | undefined,
): PublicLadderDto | undefined {
  if (!ladders) return undefined;
  return ladders.find(
    (ladder) => ladder.ladder.toLowerCase() === RANKED_LADDER_SLUG,
  );
}

function parseNextRunAt(cronExpression: string, baseDate?: Date): Date | null {
  const parser = cronParser as unknown as {
    parseExpression?: (
      expression: string,
      options?: { currentDate?: Date; tz?: string },
    ) => { next: () => { toDate: () => Date } };
    CronExpressionParser?: {
      parse: (
        expression: string,
        options?: { currentDate?: Date; tz?: string },
      ) => { next: () => { toDate: () => Date } };
    };
    default?: {
      parseExpression?: (
        expression: string,
        options?: { currentDate?: Date; tz?: string },
      ) => { next: () => { toDate: () => Date } };
      CronExpressionParser?: {
        parse: (
          expression: string,
          options?: { currentDate?: Date; tz?: string },
        ) => { next: () => { toDate: () => Date } };
      };
    };
  };

  const parseExpression =
    parser.parseExpression ?? parser.default?.parseExpression;
  const parse =
    parser.CronExpressionParser?.parse ??
    parser.default?.CronExpressionParser?.parse;

  try {
    if (parseExpression) {
      return parseExpression(cronExpression, {
        currentDate: baseDate ?? new Date(),
        tz: "UTC",
      })
        .next()
        .toDate();
    }
    if (parse) {
      return parse(cronExpression, {
        currentDate: baseDate ?? new Date(),
        tz: "UTC",
      })
        .next()
        .toDate();
    }
  } catch {
    return null;
  }

  return null;
}

function getCountdownParts(diffMs: number): CountdownParts {
  const totalSeconds = Math.max(0, Math.ceil(diffMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function formatCountdown(parts: CountdownParts): string {
  const pad = (value: number) => value.toString().padStart(2, "0");
  const totalHours = parts.days * 24 + parts.hours;
  return `${pad(totalHours)}:${pad(parts.minutes)}:${pad(parts.seconds)}`;
}

function formatNextRunDate(nextRunAt: Date): string {
  return nextRunAt.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  });
}

type CompetePageSidebarProps = {
  competitionOptions: CompetitionOption[];
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  session: SessionInfo;
};

export const CompeteSidebar = ({
  competitionOptions,
  collapsed,
  setCollapsed,
  session,
}: CompetePageSidebarProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

  const { activeOptions, pastOptions, internalOptions } =
    splitCompetitionOptions(competitionOptions);
  const currentCompetitionName =
    competitionOptions.find((option) => option.slug === competitionSlug)?.name ??
    "Select Competition";

  const { fetchTeam, hasTeam, teamIsLoading } = useTeamStore();
  React.useEffect(() => {
    fetchTeam(competitionSlug); // fetch for this competition
  }, [competitionSlug, fetchTeam]);

  return (
    <div className={`compete-sidebar ${collapsed ? "collapsed" : ""}`}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed((prev) => !prev)}
      >
        {collapsed ? <SidebarOpenIcon /> : <SidebarCloseIcon />}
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
              <TrophyIcon className="w-5 h-5 shrink-0 !text-primary" />
            </span>

            {!collapsed && (
              <span className="label truncate">{currentCompetitionName}</span>
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="right"
          align="start"
          sideOffset={8}
          className="shadow-lg min-w-48"
        >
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
            <div
              className={`compete-sidebar-link ${collapsed ? "collapsed" : ""}`}
            >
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
          <RankedMatchTimer competitionSlug={competitionSlug} />
        </>
      )}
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
      <p className="my-1 px-2 py-1 text-center text-[0.7rem] uppercase tracking-wider text-muted-foreground">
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
    className={current ? "bg-zinc-900 font-semibold" : ""}
  >
    {option.name}
  </DropdownMenuItem>
);

type RankedMatchTimerProps = {
  competitionSlug: string;
};

const RankedMatchTimer = ({ competitionSlug }: RankedMatchTimerProps) => {
  const { data: ladders } = useSWR(
    competitionSlug ? ["ladders", competitionSlug] : null,
    ([, slug]) => getLaddersByCompetition(slug),
    {
      revalidateOnFocus: true,
    },
  );

  const rankedLadder = React.useMemo(() => getRankedLadder(ladders), [ladders]);

  const cronExpression = rankedLadder?.scheduledMatchmakingCron;
  const normalizedCron = cronExpression?.trim().replace(/\s+/g, " ");
  const isEnabled = rankedLadder?.scheduledMatchmakingEnabled ?? false;
  const [nextRunAtMs, setNextRunAtMs] = React.useState<number | null>(null);
  const [nowMs, setNowMs] = React.useState(() => Date.now());
  const lastToastAtRef = React.useRef<number | null>(null);
  const lastToastRunAtRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (!isEnabled || !normalizedCron) {
      setNextRunAtMs(null);
      lastToastAtRef.current = null;
      lastToastRunAtRef.current = null;
      return;
    }

    const next = parseNextRunAt(normalizedCron, new Date());
    setNextRunAtMs(next ? next.getTime() : null);
  }, [normalizedCron, isEnabled]);

  React.useEffect(() => {
    if (!isEnabled || !normalizedCron) return;

    setNowMs(Date.now());
    const intervalId = setInterval(
      () => setNowMs(Date.now()),
      COUNTDOWN_TICK_MS,
    );
    return () => clearInterval(intervalId);
  }, [normalizedCron, isEnabled]);

  React.useEffect(() => {
    if (!isEnabled || !normalizedCron || nextRunAtMs === null) return;
    if (nowMs < nextRunAtMs) return;

    const shouldToast =
      lastToastRunAtRef.current !== nextRunAtMs &&
      (lastToastAtRef.current === null ||
        nowMs - lastToastAtRef.current >= TOAST_COOLDOWN_MS);

    if (shouldToast) {
      toast.info("Ranked matchmaking is running now!");
      lastToastAtRef.current = nowMs;
      lastToastRunAtRef.current = nextRunAtMs;
    }

    const next = parseNextRunAt(normalizedCron, new Date(nowMs + 1000));
    setNextRunAtMs(next ? next.getTime() : null);
  }, [normalizedCron, isEnabled, nextRunAtMs, nowMs]);

  if (!rankedLadder || !isEnabled || !normalizedCron) {
    return null;
  }

  const countdown = nextRunAtMs ? getCountdownParts(nextRunAtMs - nowMs) : null;
  const nextRunAt = nextRunAtMs ? new Date(nextRunAtMs) : null;

  if (!nextRunAt || !countdown) {
    return null;
  }

  return (
    <div className="compete-sidebar-timer">
      <div className="compete-sidebar-timer-label">Next Matchmaking Cycle</div>
      <div className="compete-sidebar-timer-countdown">
        {formatCountdown(countdown)}
      </div>
      <div className="compete-sidebar-timer-date">
        {formatNextRunDate(nextRunAt)}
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
