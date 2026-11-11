"use client";

import React from "react";
import {
  AreaChart,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Label,
  TooltipProps,
  Area,
  CartesianGrid,
  ReferenceArea,
} from "recharts";
import useSWR from "swr";
import { getGlickoHistoryByTeamUuidAndLadder } from "@/api/bytefight";
import "./EloHistory.css";
import { CompetePageCard } from "../../components/CompetePageCard";
import {
  formatDateTime,
  getAxisTickmarks,
  toNiceNumber,
} from "@/app/util/util";
import { LoadingBlock } from "@/components";
import { ErrorBlock } from "@/components";
import { FormattedGlickoHistory } from "../types";
import { useIsMobile } from "@/hooks/use-mobile";

/** how much the rating chart y-axis extends outward past min/max rating (in elo) */
const Y_AXIS_PADDING = 50;

const DEFAULT_ELO = 1500;

/** idk lmao, just setting this for if theres no matches ig. (doesnt rlly matter) */
const DEFAULT_AXIS_RANGE = [DEFAULT_ELO - 100, DEFAULT_ELO + 100];

export function EloGraph({ teamUuid }: { teamUuid: string }) {
  const { data: glickoHistory, error } = useSWR<unknown>(teamUuid, () =>
    getGlickoHistoryByTeamUuidAndLadder(teamUuid, "ranked"),
  );
  const formattedData: FormattedGlickoHistory[] = React.useMemo(() => {
    if (!glickoHistory) return [];

    const points: Array<{ glicko: number; saveDate?: string }> = [];

    if (Array.isArray(glickoHistory)) {
      for (const entry of glickoHistory) {
        if (!entry || typeof entry !== "object") continue;
        const entryRecord = entry as Record<string, unknown>;
        const glickoValue =
          typeof entryRecord.glicko === "number"
            ? entryRecord.glicko
            : typeof entryRecord.newGlicko === "number"
              ? entryRecord.newGlicko
              : undefined;
        if (glickoValue === undefined) continue;
        const saveDate =
          typeof entryRecord.saveDate === "string"
            ? entryRecord.saveDate
            : typeof entryRecord.recordedAt === "string"
              ? entryRecord.recordedAt
              : undefined;
        points.push({ glicko: glickoValue, saveDate });
      }
    } else if (glickoHistory && typeof glickoHistory === "object") {
      const historyRecord = glickoHistory as Record<string, unknown>;
      const glickoValues = Array.isArray(historyRecord.glicko)
        ? historyRecord.glicko
        : Array.isArray(historyRecord.glickos)
          ? historyRecord.glickos
          : [];
      const epochSeconds = Array.isArray(historyRecord.epochSecond)
        ? historyRecord.epochSecond
        : [];
      const timestamps = Array.isArray(historyRecord.timestamps)
        ? historyRecord.timestamps
        : [];

      const timeLength =
        epochSeconds.length || timestamps.length || glickoValues.length;
      const count = Math.min(glickoValues.length, timeLength);
      for (let i = 0; i < count; i++) {
        const glickoValue = glickoValues[i];
        if (typeof glickoValue !== "number") continue;

        let saveDate: string | undefined;
        if (epochSeconds.length > 0) {
          const epochValue = epochSeconds[i];
          if (typeof epochValue === "number") {
            saveDate = new Date(epochValue * 1000).toISOString();
          }
        } else if (timestamps.length > 0) {
          const timestampValue = timestamps[i];
          if (typeof timestampValue === "string") {
            saveDate = timestampValue;
          }
        }

        points.push({ glicko: glickoValue, saveDate });
      }
    }

    const total = points.length;
    return points.map((point, index) => {
      const previous = index > 0 ? points[index - 1].glicko : point.glicko;
      return {
        i: index,
        numAgo: total - index,
        chg: point.glicko - previous,
        glicko: point.glicko,
        saveDate: point.saveDate,
      };
    });
  }, [glickoHistory]);

  const yAxisRange = React.useMemo(() => {
    if (!formattedData || formattedData.length === 0) {
      return DEFAULT_AXIS_RANGE;
    }
    let minRating = formattedData[0].glicko;
    let maxRating = formattedData[0].glicko;
    formattedData.forEach((entry) => {
      if (entry.glicko !== undefined) {
        if (minRating === undefined || entry.glicko < minRating)
          minRating = entry.glicko;
        if (maxRating === undefined || entry.glicko > maxRating)
          maxRating = entry.glicko;
      }
    });

    return minRating === undefined || maxRating === undefined
      ? DEFAULT_AXIS_RANGE
      : [minRating - Y_AXIS_PADDING, maxRating + Y_AXIS_PADDING];
  }, [formattedData]);
  const yAxisTicks = React.useMemo(() => {
    const ticksDist = toNiceNumber((yAxisRange[1] - yAxisRange[0]) / 8);
    return getAxisTickmarks(yAxisRange[0], yAxisRange[1], ticksDist);
  }, [yAxisRange]);


  const isMobile = useIsMobile();

  // stores numAgo labels. for dragging to show elo change over a timerange. both null = not currently dragging.
  // ^^ dont do this on mobile
  const [mouseDragStartX, setMouseDragStartX] = React.useState<number | null>(
    null,
  );
  const [mouseDragCurrX, setMouseDragCurrX] = React.useState<number | null>(
    null,
  );

  return (
    <CompetePageCard header="Elo History" className="lg:h-[32rem] h-96">
      {glickoHistory ? (
        <ResponsiveContainer className="font-mono">
          <AreaChart
            onMouseDown={(e) => {
              if (!e) return; // happening in dev on mobile sometimes for some reason??? idk
              if (e.activeLabel !== undefined) {
                // typescript thinks its a string even though its actually a number lmao
                setMouseDragStartX(parseInt(e.activeLabel));
              }
            }}
            onMouseUp={() => {
              setMouseDragStartX(null);
              setMouseDragCurrX(null);
            }}
            onMouseMove={(e) => {
              if (isMobile) return; // dont do this on mobile
              if (mouseDragStartX !== null && e.activeLabel) {
                setMouseDragCurrX(parseInt(e.activeLabel));
              }
            }}
            margin={{ left: -60, top: 10, bottom: 20 }}
            data={formattedData}
          >
            <Area
              animationDuration={500}
              type="linear"
              dataKey="glicko"
              fill="hsl(var(--primary))"
              stroke="hsl(var(--primary))"
              fillOpacity={0.1}
              strokeWidth={2}
              dot={false}
            />

            <XAxis
              dataKey="numAgo"
              reversed={true}
              type="number"
              className="select-none"
              domain={[0, formattedData.length - 1]}
              ticks={getAxisTickmarks(
                0,
                formattedData.length - 1,
                toNiceNumber(formattedData.length / 10),
              )}
            >
              <Label
                value="# of Matches Ago"
                position="insideBottom"
                offset={-10}
              />
            </XAxis>

            <CartesianGrid
              vertical={false}
              stroke="hsl(var(--muted-foreground))"
              strokeOpacity={0.15}
            />

            <YAxis
              type="number"
              className="select-none"
              domain={yAxisRange}
              ticks={yAxisTicks}
              tick={{
                dx: 40,
                dy: -10,
                fontSize: 12,
                fill: "hsl(var(--muted-foreground))",
                style: {
                  textShadow: "0 0 3px hsl(var(--background))",
                },
              }}
            />

            {mouseDragStartX !== null && mouseDragCurrX !== null && (
              <ReferenceArea
                x1={mouseDragStartX}
                x2={mouseDragCurrX}
                fill="hsl(var(--primary))"
                fillOpacity={0.1}
              />
            )}

            <Tooltip
              cursor={{
                stroke: "hsl(var(--primary))",
                strokeWidth: 1,
                opacity: 0.3,
                pointerEvents: "none",
              }}
              animationDuration={0}
              animationEasing="linear"
              content={
                <CustomTooltip
                  dragStartData={
                    mouseDragStartX !== null && mouseDragCurrX !== null
                      ? formattedData.at(
                          -Math.max(mouseDragStartX, mouseDragCurrX),
                        )
                      : undefined
                  }
                  dragEndData={
                    mouseDragStartX !== null && mouseDragCurrX !== null
                      ? formattedData.at(
                          -Math.min(mouseDragStartX, mouseDragCurrX),
                        )
                      : undefined
                  }
                />
              }
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : error ? (
        <ErrorBlock />
      ) : (
        <LoadingBlock />
      )}
    </CompetePageCard>
  );
}

interface CustomTooltipProps extends TooltipProps<string, string> {
  dragStartData?: FormattedGlickoHistory;
  dragEndData?: FormattedGlickoHistory;
}
/**
 * Thing that shows up when you hover over the elo graph
 */
function CustomTooltip(props: CustomTooltipProps): React.ReactNode {
  if (props.active && props.payload?.length) {
    const realPayload = props.payload[0].payload;

    let ratingChangeStr;
    let ratingChangeColor;
    if (props.dragStartData && props.dragEndData) {
      const change = props.dragEndData.glicko - props.dragStartData.glicko;
      ratingChangeStr =
        change >= 0 ? `+${Math.round(change)}` : `${Math.round(change)}`;
      ratingChangeColor =
        change >= 0 ? "hsl(var(--win-color))" : "hsl(var(--loss-color))";
    } else if (realPayload.i === 0) {
      // first entry
      ratingChangeStr = "initial";
      ratingChangeColor = "hsl(var(--draw-color))";
    } else {
      const roundedChg = Math.round(realPayload.chg);
      ratingChangeStr =
        realPayload.chg > 0
          ? `+${roundedChg}`
          : roundedChg === 0
            ? `${roundedChg}`
            : `${roundedChg}`;
      ratingChangeColor =
        realPayload.chg > 0
          ? "hsl(var(--win-color))"
          : roundedChg === 0
            ? "hsl(var(--draw-color))"
            : "hsl(var(--loss-color))";
    }

    return (
      <div className="team-elo-chart-tooltip">
        <p className="text-primary text-xl font-semibold">
          <span className="align-top">{Math.round(realPayload.glicko)}</span>
          <span
            className="align-top text-lg font-bold"
            style={{ color: ratingChangeColor }}
          >
            &nbsp;({ratingChangeStr})
          </span>
        </p>
        <p className="text-muted-foreground text-sm">
          {props.dragStartData && props.dragEndData ? (
            <>
              {props.dragStartData.numAgo} &rarr; {props.dragEndData.numAgo}
            </>
          ) : (
            realPayload.numAgo
          )}
          &nbsp;
          {realPayload.numAgo === 1 ? "match" : "matches"} ago
        </p>
        <p className="text-muted-foreground text-sm">
          {realPayload.saveDate
            ? formatDateTime(realPayload.saveDate)
            : "Unknown date"}
        </p>
      </div>
    );
  }
  return null;
}

