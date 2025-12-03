'use client';

import React from "react";
import { AreaChart, Tooltip, ResponsiveContainer, XAxis, YAxis, Label, TooltipProps, Area, CartesianGrid, ReferenceArea } from "recharts";
import useSWR from "swr";
import { getGlickoHistory } from "@/api/bytefight";
import './EloHistory.css';
import { TeamPageCard } from "./Card";
import { formatDateTime, getAxisTickmarks, toNiceNumber } from "../../../util/util";
import { LoadingBlock } from "@/components/loading-block";
import { ErrorBlock } from "@/components/error-block";
import { FormattedGlickoHistory } from "../types";

/** how much the rating chart y-axis extends outward past min/max rating (in elo) */
const Y_AXIS_PADDING = 50; 

const DEFAULT_ELO = 1500;

/** idk lmao, just setting this for if theres no matches ig. (doesnt rlly matter) */
const DEFAULT_AXIS_RANGE = [DEFAULT_ELO - 100, DEFAULT_ELO + 100];


export function EloGraph({ teamUuid }: { teamUuid: string }) {
	const { data: glickoHistory, error } = useSWR(teamUuid, () => getGlickoHistory(teamUuid));
	const formattedData: FormattedGlickoHistory[] = React.useMemo(() => (
		glickoHistory?.sort((a, b) => (
			a.saveDate && b.saveDate?
				new Date(a.saveDate).getTime() - new Date(b.saveDate).getTime() 
			: 
				0
		))?.map((entry, i) => {
			// computing previous change.
			// SOMEONE PLEASE MAKE THE FIELDS OF GLICKOHISTORY NON-OPTIONAL!!!!!!!!
			const prev = glickoHistory[i - 1];
			let chg = 0;
			if (entry.glicko !== undefined) {
				if (i === 0) {
					chg = entry.glicko - DEFAULT_ELO;
				} else if (prev?.glicko !== undefined) {
					chg = entry.glicko - prev.glicko;
				}
			}

			return {
				i,
				numAgo: glickoHistory.length - i,
				chg,
				...entry,
			};
		}) || []
	), [glickoHistory]);

	const yAxisRange = React.useMemo(() => {
		if (!formattedData || formattedData.length === 0) {
			return DEFAULT_AXIS_RANGE;
		}
		let minRating = formattedData[0].glicko;
		let maxRating = formattedData[0].glicko;
		formattedData.forEach(entry => {
			if (entry.glicko !== undefined) {
				if (minRating === undefined || entry.glicko < minRating) minRating = entry.glicko;
				if (maxRating === undefined || entry.glicko > maxRating) maxRating = entry.glicko;
			}
		});

		return minRating === undefined || maxRating === undefined?
			DEFAULT_AXIS_RANGE : [minRating - Y_AXIS_PADDING, maxRating + Y_AXIS_PADDING];
	}, [formattedData]);
	const yAxisTicks = React.useMemo(() => {
		const ticksDist = toNiceNumber((yAxisRange[1] - yAxisRange[0]) / 8);
		return getAxisTickmarks(yAxisRange[0], yAxisRange[1], ticksDist);
	}, [yAxisRange]);

	// stores numAgo labels. for dragging to show elo change over a timerange. both null = not currently dragging.
	const [mouseDragStartX, setMouseDragStartX] = React.useState<number | null>(null);
	const [mouseDragCurrX, setMouseDragCurrX] = React.useState<number | null>(null);

	return (
		<TeamPageCard title="Elo History" className="lg:h-[32rem] h-96">
			{glickoHistory? (
				<ResponsiveContainer>
					<AreaChart 
					onMouseDown={e => {
						if (e.activeLabel !== undefined) {
							// typescript thinks its a string even though its actually a number lmao
							setMouseDragStartX(parseInt(e.activeLabel));
						}
					}}
					onMouseUp={() => {
						setMouseDragStartX(null);
						setMouseDragCurrX(null);
					}}
					onMouseMove={e => {
						if (mouseDragStartX !== null && e.activeLabel) {
							setMouseDragCurrX(parseInt(e.activeLabel));
						}
					}} 
					margin={{left: -60, top: 10, bottom: 20}} data={formattedData}>

						<Area 
						animationDuration={500}
						type="linear" 
						dataKey="glicko" 
						fill="hsl(var(--primary))"
						stroke="hsl(var(--primary))" 
						fillOpacity={0.1}
						strokeWidth={2}
						dot={false} />

						<XAxis 
						dataKey="numAgo" 
						reversed={true}
						type="number" 
						className="select-none"
						domain={[0, formattedData.length - 1]} 
						ticks={
							getAxisTickmarks(0, formattedData.length - 1, toNiceNumber((formattedData.length) / 10))
						}>
							<Label value="# of Matches Ago" position="insideBottom" offset={-10} />
						</XAxis>

						<CartesianGrid vertical={false} stroke="hsl(var(--muted-foreground))" strokeOpacity={0.15} />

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
								textShadow: '0 0 3px hsl(var(--background))',
							}
						}} />

						{mouseDragStartX !== null && mouseDragCurrX !== null && (
							<ReferenceArea 
							x1={mouseDragStartX}
							x2={mouseDragCurrX}
							fill="hsl(var(--primary))"
							fillOpacity={0.1} />
						)}

						<Tooltip 
						cursor={{
							stroke: 'hsl(var(--primary))',
							strokeWidth: 1,
							opacity: 0.3,
							pointerEvents: 'none',
						}} 
						animationDuration={0} 
						animationEasing="linear" 
						content={
							<CustomTooltip 
							dragStartData={mouseDragStartX !== null && mouseDragCurrX !== null? 
								formattedData.at(-Math.max(mouseDragStartX, mouseDragCurrX)) : undefined} 
							dragEndData={mouseDragStartX !== null && mouseDragCurrX !== null? 
								formattedData.at(-Math.min(mouseDragStartX, mouseDragCurrX)) : undefined} />
						} />
					</AreaChart>
				</ResponsiveContainer>
			) : error? (
				<ErrorBlock />
			) : /* else */ (
				<LoadingBlock />
			)}
		</TeamPageCard>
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
			const change = props.dragEndData.glicko! - props.dragStartData.glicko!;
			ratingChangeStr = change >= 0 ? `+${Math.round(change)}` : `${Math.round(change)}`;
			ratingChangeColor = change >= 0 ? 'hsl(var(--win-color))' : 'hsl(var(--loss-color))';
		} else if (realPayload.i === 0) {
			// first entry
			ratingChangeStr = "initial"
			ratingChangeColor = 'hsl(var(--draw-color))';
		} else {
			const roundedChg = Math.round(realPayload.chg);
			ratingChangeStr = realPayload.chg > 0? `+${roundedChg}` : roundedChg === 0? `${roundedChg}` : `${roundedChg}`;
			ratingChangeColor = realPayload.chg > 0? 'hsl(var(--win-color))' : roundedChg === 0? 'hsl(var(--draw-color))' : 'hsl(var(--loss-color))';
		} 

    return (
      <div className="team-elo-chart-tooltip">
				<p className="text-primary text-xl font-semibold">
					<span className="align-top">
						{Math.round(realPayload.glicko)}
					</span>
					<span className="align-top text-lg font-bold" style={{ color: ratingChangeColor }}>
						&nbsp;({ratingChangeStr})
					</span>
				</p>
				<p className="text-muted-foreground text-sm">
					{props.dragStartData && props.dragEndData?
						<>{props.dragStartData.numAgo} &rarr; {props.dragEndData.numAgo}</>
					:
						realPayload.numAgo
					}
					&nbsp;
					{realPayload.numAgo === 1? 'match' : 'matches'} ago
				</p>
				<p className="text-muted-foreground text-sm">
					{formatDateTime(realPayload.saveDate)}
				</p>
      </div>
    );
  }
  return null;
};
