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
} from "recharts";
import useSWR from "swr";
import { getGlickoHistoryByTeamUuidAndLadder } from "@/api/bytefight";
import "./EloHistory.css";
import {
  clamp,
  formatDateTime,
  getAxisTickmarks,
  toNiceNumber,
} from "@/app/util/util";
import { LoadingBlock } from "@/components";
import { ErrorBlock } from "@/components";
import { FormattedGlickoHistory } from "../types";
import { TeamGlickoHistoryDto } from "@/api/model";
import { cn } from "@/utils/shadcn";


/** how much the rating chart y-axis extends outward past min/max rating (in elo) */
const Y_AXIS_PADDING = 100;
const DEFAULT_ELO = 1500;
/** idk lmao, just setting this for if theres no matches ig. (doesnt rlly matter) */
const DEFAULT_AXIS_RANGE = [DEFAULT_ELO - 100, DEFAULT_ELO + 100];
/** min # of points when zoomed in */
const DEEPEST_ZOOM_X_POINTS = 5;
const ZOOM_SENSITIVITY = 0.002;
/** exponential constant for zoom easing */
const ZOOM_EASING_MS = 60;
/** do not animate zooming past this many datapoints cuz lag */
const MAX_ANIMATED_ZOOM_POINTS = 5000;
const XL_MEDIA_QUERY = "(min-width: 1280px)";
const DEFAULT_CLASSES = "flex flex-col max-xl:h-[20rem] xl:h-[36rem]";


type EloGraphProps = {
  teamUuid: string;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children">;

export function EloGraph({ teamUuid, className, ...rest }: EloGraphProps) {
  const { data: glickoHistory, error } = useSWR<TeamGlickoHistoryDto>(
    teamUuid,
    () => getGlickoHistoryByTeamUuidAndLadder(teamUuid, "ranked"),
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
      const glickoValues = glickoHistory.glicko;
      const epochSeconds = glickoHistory.epochSecond;

      const timeLength = epochSeconds.length || glickoValues.length;
      const count = Math.min(glickoValues.length, timeLength);
      for (let i = 0; i < count; i++) {
        const glickoValue = glickoValues[i];
        if (typeof glickoValue !== "number") continue;

        let saveDate: string | undefined;
        if (epochSeconds.length > 0) {
          const epochValue = epochSeconds[i];
          saveDate = new Date(epochValue * 1000).toISOString();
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

  /** x-axis range (in numAgo) when fully zoomed out */
  const fullXMax = Math.max(formattedData.length, 1);

  // visible x-axis range (in numAgo) set by scroll-zooming and drag-panning. null = fully zoomed out.
  const [zoomDomain, setZoomDomain] = React.useState<[number, number] | null>(
    null,
  );
  // the area's entry animation would replay on every zoom step, so its turned off after the first zoom
  const [hasZoomed, setHasZoomed] = React.useState(false);
  /** numAgo label currently under the cursor, which is the point zooming is anchored on */
  const hoveredXRef = React.useRef<number | null>(null);

  // clamped in case the data changed (and got shorter) while zoomed in
  const xDomain: [number, number] = React.useMemo(() => {
    if (!zoomDomain) return [0, fullXMax];
    const span = Math.min(zoomDomain[1] - zoomDomain[0], fullXMax);
    const min = clamp(zoomDomain[0], 0, fullXMax - span);
    return [min, min + span];
  }, [zoomDomain, fullXMax]);

  const xAxisTicks = React.useMemo(
    () =>
      getAxisTickmarks(
        xDomain[0],
        xDomain[1],
        // rounded up so zoomed in ticks dont land on fractional matches
        Math.ceil(toNiceNumber((xDomain[1] - xDomain[0]) / 10)),
      ),
    [xDomain],
  );

  // scroll-zooming eases the displayed range towards a target range instead of jumping straight to it.
  /** range the zoom is easing towards. null = not currently animating */
  const zoomTargetRef = React.useRef<[number, number] | null>(null);
  /** the range currently on screen, readable from event handlers and animation frames */
  const displayedXDomainRef = React.useRef<[number, number]>(xDomain);
  const zoomFrameRef = React.useRef(0);
  const lastZoomFrameTimeRef = React.useRef(0);
  React.useEffect(() => {
    // while animating, the animation frames keep this up to date themselves (a late render could set it back a frame)
    if (zoomTargetRef.current === null) displayedXDomainRef.current = xDomain;
  }, [xDomain]);
  const stopZoomAnimation = React.useCallback(() => {
    cancelAnimationFrame(zoomFrameRef.current);
    zoomTargetRef.current = null;
  }, []);
  const pointCount = formattedData.length;

  // wheel listener has to be attached manually since react's onWheel is passive (cant preventDefault page scroll)
  const [chartWrapper, setChartWrapper] = React.useState<HTMLDivElement | null>(
    null,
  );
  React.useEffect(() => {
    if (!chartWrapper) return;

    const animate = () => {
      zoomFrameRef.current = requestAnimationFrame((now) => {
        const target = zoomTargetRef.current;
        if (!target) return;

        const elapsed = now - lastZoomFrameTimeRef.current;
        lastZoomFrameTimeRef.current = now;
        const progress = 1 - Math.exp(-elapsed / ZOOM_EASING_MS);
        const [min, max] = displayedXDomainRef.current;
        const next: [number, number] = [
          min + (target[0] - min) * progress,
          max + (target[1] - max) * progress,
        ];

        // close enough that the difference isnt visible, so snap to the target and stop
        const tolerance = (target[1] - target[0]) * 0.001;
        if (
          Math.abs(target[0] - next[0]) < tolerance &&
          Math.abs(target[1] - next[1]) < tolerance
        ) {
          zoomTargetRef.current = null;
          displayedXDomainRef.current = target;
          setZoomDomain(target[1] - target[0] >= fullXMax ? null : target);
          return;
        }

        displayedXDomainRef.current = next;
        setZoomDomain(next);
        animate();
      });
    };

    const onWheel = (e: WheelEvent) => {
      // below xl = mobile layout so its rlly hard to scroll
      // down the page when this giant scroll yoinker is in the way
      if (!window.matchMedia(XL_MEDIA_QUERY).matches) return;

      if (e.deltaY === 0) return;
      e.preventDefault();

      // deltaMode 1 = scroll amount is in lines instead of pixels (firefox w/ mouse wheel)
      const deltaPx = clamp(e.deltaY * (e.deltaMode === 1 ? 33 : 1), -300, 300);
      const zoomFactor = Math.exp(deltaPx * ZOOM_SENSITIVITY);

      // zooms compound on the range currently being eased towards (if any), not the one on screen
      const displayed = displayedXDomainRef.current;
      const base = zoomTargetRef.current ?? displayed;
      const newSpan = clamp(
        (base[1] - base[0]) * zoomFactor,
        Math.min(DEEPEST_ZOOM_X_POINTS, fullXMax),
        fullXMax,
      );

      // keep the anchor at the same horizontal position on the chart (center if not hovering a point)
      const [min, max] = displayed;
      const anchor = hoveredXRef.current;
      const anchorX =
        anchor !== null && anchor >= min && anchor <= max
          ? anchor
          : (min + max) / 2;
      const anchorFraction = (anchorX - min) / (max - min);
      const newMin = clamp(
        anchorX - anchorFraction * newSpan,
        0,
        fullXMax - newSpan,
      );
      const target: [number, number] = [newMin, newMin + newSpan];

      setHasZoomed(true);

      const shouldAnimate =
        pointCount <= MAX_ANIMATED_ZOOM_POINTS &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!shouldAnimate) {
        displayedXDomainRef.current = target;
        setZoomDomain(newSpan >= fullXMax ? null : target);
        return;
      }

      const alreadyAnimating = zoomTargetRef.current !== null;
      zoomTargetRef.current = target;
      if (!alreadyAnimating) {
        lastZoomFrameTimeRef.current = performance.now();
        animate();
      }
    };

    chartWrapper.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      chartWrapper.removeEventListener("wheel", onWheel);
      stopZoomAnimation();
    };
  }, [chartWrapper, fullXMax, pointCount, stopZoomAnimation]);

  // dragging pans the x-axis while zoomed in. mouse only, since touch dragging is for scrolling the page
  const [isPanning, setIsPanning] = React.useState(false);
  const lastPanClientXRef = React.useRef(0);
  React.useEffect(() => {
    if (!isPanning || !chartWrapper) return;

    // listening on window so the pan keeps going (and can end) when the cursor leaves the chart
    const onPointerMove = (e: PointerEvent) => {
      const deltaPx = e.clientX - lastPanClientXRef.current;
      lastPanClientXRef.current = e.clientX;
      // the grid spans exactly the plot area, which is slightly narrower than the wrapper
      const plotWidth =
        chartWrapper
          .querySelector(".recharts-cartesian-grid")
          ?.getBoundingClientRect().width || chartWrapper.clientWidth;
      if (!plotWidth) return;

      setZoomDomain((prev) => {
        if (!prev) return prev;
        const span = prev[1] - prev[0];
        // x-axis is reversed, so dragging right brings in older (higher numAgo) matches
        const newMin = clamp(
          prev[0] + (deltaPx / plotWidth) * span,
          0,
          fullXMax - span,
        );
        return [newMin, newMin + span];
      });
    };
    const stopPanning = () => setIsPanning(false);

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopPanning);
    window.addEventListener("pointercancel", stopPanning);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopPanning);
      window.removeEventListener("pointercancel", stopPanning);
    };
  }, [isPanning, chartWrapper, fullXMax]);

  // y-axis fits only whats visible, plus one point past each edge since the line continues to them
  const visibleData = React.useMemo(
    () =>
      formattedData.filter(
        (entry) =>
          entry.numAgo >= Math.floor(xDomain[0]) &&
          entry.numAgo <= Math.ceil(xDomain[1]),
      ),
    [formattedData, xDomain],
  );

  const yAxisRange = React.useMemo(() => {
    if (visibleData.length === 0) {
      return DEFAULT_AXIS_RANGE;
    }
    let minRating = visibleData[0].glicko;
    let maxRating = visibleData[0].glicko;
    visibleData.forEach((entry) => {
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
  }, [visibleData]);
  const yAxisTicks = React.useMemo(() => {
    const ticksDist = toNiceNumber((yAxisRange[1] - yAxisRange[0]) / 8);
    return getAxisTickmarks(yAxisRange[0], yAxisRange[1], ticksDist);
  }, [yAxisRange]);

  return (
    <div className={cn(DEFAULT_CLASSES, className)} {...rest}>
      {glickoHistory ? (
        <div
          ref={setChartWrapper}
          className={cn(
            "relative min-h-0 flex-1 select-none",
            zoomDomain && (isPanning ? "cursor-grabbing" : "cursor-grab"),
          )}
          onPointerDown={(e) => {
            if (e.pointerType === "touch" || e.button !== 0 || !zoomDomain)
              return;
            stopZoomAnimation(); // otherwise the zoom would keep easing and fight the pan
            lastPanClientXRef.current = e.clientX;
            setIsPanning(true);
          }}
        >
          <ResponsiveContainer className="font-mono">
            <AreaChart
              onMouseLeave={() => {
                hoveredXRef.current = null;
              }}
              onMouseMove={(e) => {
                // typescript thinks activeLabel is a string even though its actually a number lmao
                hoveredXRef.current =
                  e?.activeLabel !== undefined ? parseInt(e.activeLabel) : null;
              }}
              margin={{ left: -60, bottom: 20 }}
              data={formattedData}
            >
              <Area
                isAnimationActive={!hasZoomed}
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
                domain={xDomain}
                allowDataOverflow
                ticks={xAxisTicks}
                fontSize={12}
              >
                <Label
                  value="# of Matches Ago"
                  position="insideBottom"
                  fontSize={12}
                  offset={-10}
                />
              </XAxis>

              {formattedData.length > 0 && (
                <CartesianGrid
                  vertical={false}
                  stroke="hsl(var(--muted-foreground))"
                  strokeOpacity={0.15}
                />
              )}

              <YAxis
                type="number"
                className="select-none"
                domain={yAxisRange}
                allowDataOverflow
                ticks={yAxisTicks}
                tick={{
                  dx: 40,
                  dy: -10,
                  fontSize: 12,
                  fill: "hsl(var(--muted-foreground))",
                  style: {
                    textShadow: "0 0 2px hsl(var(--themecolor)), 0 0 4px hsl(var(--background))",
                  },
                }}
              />

              {/* hidden while panning so it doesnt flicker between points as they slide under the cursor */}
              {!isPanning && (
                <Tooltip
                  cursor={{
                    stroke: "hsl(var(--primary))",
                    strokeWidth: 1,
                    opacity: 0.3,
                    pointerEvents: "none",
                  }}
                  animationDuration={0}
                  animationEasing="linear"
                  content={<CustomTooltip />}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>

          {formattedData.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-muted-foreground">
              No data
            </div>
          )}

        </div>
      ) : error ? (
        <ErrorBlock />
      ) : (
        <LoadingBlock />
      )}
    </div>
  );
}

/**
 * Thing that shows up when you hover over the elo graph
 */
function CustomTooltip(props: TooltipProps<string, string>): React.ReactNode {
  if (props.active && props.payload?.length) {
    const realPayload = props.payload[0].payload;

    let ratingChangeStr;
    let ratingChangeColor;
    if (realPayload.i === 0) {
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
          {realPayload.numAgo}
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
