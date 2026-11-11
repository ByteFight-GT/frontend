"use client";

import React from "react";
import useSWR from "swr";
import * as cronParser from "cron-parser";
import { toast } from "sonner";
import { getLaddersByCompetition } from "@/api/bytefight";
import type { PublicLadderDto } from "@/api/model";
import { DEFAULT_LADDER_SLUG } from "@/utils/competition";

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
  return ladders?.find(
    (ladder) => ladder.ladder.toLowerCase() === DEFAULT_LADDER_SLUG,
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
      }).next().toDate();
    }
    if (parse) {
      return parse(cronExpression, {
        currentDate: baseDate ?? new Date(),
        tz: "UTC",
      }).next().toDate();
    }
  } catch {
    return null;
  }

  return null;
}

function getCountdownParts(diffMs: number): CountdownParts {
  const totalSeconds = Math.max(0, Math.ceil(diffMs / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function formatCountdown(parts: CountdownParts): string {
  const pad = (value: number) => value.toString().padStart(2, "0");
  return `${pad(parts.days * 24 + parts.hours)}:${pad(parts.minutes)}:${pad(parts.seconds)}`;
}

function formatNextRunDate(nextRunAt: Date): string {
  return nextRunAt.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export function RankedMatchTimer({
  competitionSlug,
}: {
  competitionSlug: string;
}) {
  const { data: ladders } = useSWR(
    competitionSlug ? ["ladders", competitionSlug] : null,
    ([, slug]) => getLaddersByCompetition(slug),
    { revalidateOnFocus: true },
  );
  const rankedLadder = React.useMemo(() => getRankedLadder(ladders), [ladders]);
  const normalizedCron = rankedLadder?.scheduledMatchmakingCron?.trim().replace(/\s+/g, " ");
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
    const next = parseNextRunAt(normalizedCron);
    setNextRunAtMs(next ? next.getTime() : null);
  }, [normalizedCron, isEnabled]);

  React.useEffect(() => {
    if (!isEnabled || !normalizedCron) return;
    setNowMs(Date.now());
    const intervalId = setInterval(() => setNowMs(Date.now()), COUNTDOWN_TICK_MS);
    return () => clearInterval(intervalId);
  }, [normalizedCron, isEnabled]);

  React.useEffect(() => {
    if (!isEnabled || !normalizedCron || nextRunAtMs === null || nowMs < nextRunAtMs) return;
    const shouldToast =
      lastToastRunAtRef.current !== nextRunAtMs &&
      (lastToastAtRef.current === null || nowMs - lastToastAtRef.current >= TOAST_COOLDOWN_MS);
    if (shouldToast) {
      toast.info("Ranked matchmaking is running now!");
      lastToastAtRef.current = nowMs;
      lastToastRunAtRef.current = nextRunAtMs;
    }
    const next = parseNextRunAt(normalizedCron, new Date(nowMs + 1000));
    setNextRunAtMs(next ? next.getTime() : null);
  }, [normalizedCron, isEnabled, nextRunAtMs, nowMs]);

  if (!rankedLadder || !isEnabled || !normalizedCron || nextRunAtMs === null) {
    return (
      <div className="p-2">
        <h3 className="text-sm text-muted-foreground">Upcoming Ranked Matches</h3>
        <div className="text-xl font-semibold text-muted-foreground">None Scheduled</div>
      </div>
    );
  }

  const countdown = getCountdownParts(nextRunAtMs - nowMs);
  const nextRunAt = new Date(nextRunAtMs);

  return (
    <div className="p-2">
      <h3 className="text-sm text-muted-foreground">Upcoming Ranked Matches</h3>
      <div className="text-xl font-bold">{formatCountdown(countdown)}</div>
      <div className="text-sm text-muted-foreground">{formatNextRunDate(nextRunAt)}</div>
    </div>
  );
}
