"use client";

import React from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  YAxis,
} from "recharts";
import useSWR from "swr";
import { getGlickoHistoryByTeamUuidAndLadder } from "@/api/bytefight";
import { TeamGlickoHistoryDto } from "@/api/model";
import { cn } from "@/utils/shadcn";


type RatingPoint = {
  rating: number;
};

const DEFAULT_AXIS_RANGE = [1400, 1600];
const Y_AXIS_PADDING = 50;
const DEFAULT_CLASSES = "h-20 w-full";

function getRatingPoints(history: unknown): RatingPoint[] {
  const entries: unknown[] = Array.isArray(history)
    ? history
    : history && typeof history === "object"
      ? (() => {
          const record = history as Record<string, unknown>;
          const ratings = Array.isArray(record.glicko)
            ? record.glicko
            : Array.isArray(record.glickos)
              ? record.glickos
              : [];
          return ratings.map((rating) => ({ glicko: rating }));
        })()
      : [];

  return entries.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const record = entry as Record<string, unknown>;
    const rating =
      typeof record.glicko === "number"
        ? record.glicko
        : typeof record.newGlicko === "number"
          ? record.newGlicko
          : undefined;

    return rating === undefined ? [] : [{ rating }];
  });
}

type MiniRatingHistoryProps = {
	teamUuid: string;
	mostRecent?: number; // if specified, only show max `mostRecent` of the most recent ones (otherwise all)
} & React.HTMLAttributes<HTMLDivElement>;

export function MiniRatingHistory({
  teamUuid,
  mostRecent,
  className = DEFAULT_CLASSES,
  ...rest
}: MiniRatingHistoryProps) {
  const { data: history } = useSWR<TeamGlickoHistoryDto>(
    teamUuid ? ["glicko-history", teamUuid] : null,
    ([, uuid]: [string, string]) =>
      getGlickoHistoryByTeamUuidAndLadder(uuid, "ranked"),
  );

  const data = React.useMemo(() => {
    const points = getRatingPoints(history);

    if (mostRecent == null) return points;
    if (mostRecent <= 0) return [];

    return points.slice(-mostRecent);
  }, [history, mostRecent]);
  const domain = React.useMemo(() => {
    if (data.length === 0) return DEFAULT_AXIS_RANGE;

    const ratings = data.map(({ rating }) => rating);
    return [
      Math.min(...ratings) - Y_AXIS_PADDING,
      Math.max(...ratings) + Y_AXIS_PADDING,
    ];
  }, [data]);

  if (data.length === 0) {
    return null;
  };

  return (
    <div className={cn(DEFAULT_CLASSES, className)} {...rest}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <Area
            type="monotone"
            dataKey="rating"
            fill="hsl(var(--primary))"
            fillOpacity={0.10}
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
          <YAxis
            domain={domain}
						tick={false}
            axisLine={false}
            tickLine={false}
						width={0}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
