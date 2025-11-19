'use client';

import React from "react";
import { AreaChart, Tooltip, ResponsiveContainer, XAxis, YAxis, Label, TooltipProps, Area, CartesianGrid } from "recharts";
import useSWR from "swr";
import { getGlickoHistory } from "@/api/bytefight";
import './EloHistory.css';
import { TeamPageCard } from "./Card";
import { getAxisTickmarks, toNiceNumber } from "../../../util/util";
import { LoadingBlock } from "@/components/loading-block";
import { ErrorBlock } from "@/components/error-block";

/** how much the rating chart y-axis extends outward past min/max rating (in elo) */
const Y_AXIS_PADDING = 50; 

/** idk lmao, just setting this for if theres no matches ig. (doesnt rlly matter) */
const DEFAULT_AXIS_RANGE = [0, 1000];

export function EloGraph({ teamUuid }: { teamUuid: string }) {

	// WTF??? passing in teamUuid works here, but doing any other string causes it to break.. ??????
	const { data: glickoHistory, error } = useSWR(teamUuid, () => getGlickoHistory(teamUuid));

	const formattedData = glickoHistory?.map((entry, i) => {
		
		// computing previous change.
		// SOMEONE PLEASE MAKE THE FIELDS OF GLICKOHISTORY NON-OPTIONAL!!!!!!!!
		const prev = glickoHistory[i - 1];
		let chg = 0;
		if (entry.glicko !== undefined) {
			if (i === 0) {
				chg = entry.glicko - 1500;
			} else if (prev?.glicko !== undefined) {
				chg = entry.glicko - prev.glicko;
			}
		}

		return {
			i: glickoHistory.length - i - 1,
			chg,
			...entry,
		};
	});

	const yAxisRange = React.useMemo(() => {
		if (!glickoHistory || glickoHistory.length === 0) {
			return DEFAULT_AXIS_RANGE;
		}
		let minRating = glickoHistory[0].glicko;
		let maxRating = glickoHistory[0].glicko;
		glickoHistory.forEach(entry => {
			if (entry.glicko !== undefined) {
				if (minRating === undefined || entry.glicko < minRating) minRating = entry.glicko;
				if (maxRating === undefined || entry.glicko > maxRating) maxRating = entry.glicko;
			}
		});

		return minRating === undefined || maxRating === undefined?
			DEFAULT_AXIS_RANGE : [minRating - Y_AXIS_PADDING, maxRating + Y_AXIS_PADDING];
	}, [glickoHistory]);
	const yAxisTicks = React.useMemo(() => {
		const ticksDist = toNiceNumber((yAxisRange[1] - yAxisRange[0]) / 8);
		return getAxisTickmarks(yAxisRange[0], yAxisRange[1], ticksDist);
	}, [yAxisRange]);

	return (
		<TeamPageCard title="Elo History" className="lg:h-[32rem] h-96">
			{glickoHistory? (
				<ResponsiveContainer>
					<AreaChart margin={{left: -60, top: 10, bottom: 20}} data={formattedData}>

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
						dataKey="i" 
						reversed={true}
						type="number" 
						className="select-none"
						domain={[0, glickoHistory.length - 1]} 
						ticks={
							getAxisTickmarks(0, glickoHistory.length - 1, toNiceNumber((glickoHistory.length) / 10))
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

						<Tooltip 
						cursor={{
							stroke: 'hsl(var(--primary))',
							strokeWidth: 1,
							opacity: 0.3,
							pointerEvents: 'none',
						}} 
						animationDuration={0} 
						animationEasing="linear" 
						content={<CustomTooltip />} />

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

/**
 * Thing that shows up when you hover over the elo graph
 */
const CustomTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload, label }) => {
  if (active && payload?.length) {

		const realPayload = payload[0].payload;

		const ratingChangeStr = realPayload.chg >= 0 ? `+${Math.round(realPayload.chg)}` : `${Math.round(realPayload.chg)}`;
		const ratingChangeColor = realPayload.chg >= 0 ? 'hsl(var(--win-color))' : 'hsl(var(--loss-color))';

    return (
      <div className="team-elo-chart-tooltip">
				<div className="team-elo-chart-info-row" key={`${realPayload.name}-${label}`}>
					<div>
						<p className="text-primary text-xl font-semibold">
							<span className="align-top">
								{Math.round(realPayload.glicko)}
							</span>
							<span className="align-top text-lg font-bold" style={{ color: ratingChangeColor }}>
								&nbsp;({ratingChangeStr})
							</span>
						</p>
						<p className="text-muted-foreground text-sm">
							{realPayload.i} {realPayload.i === 1? 'match' : 'matches'} ago
						</p>
						<p className="text-muted-foreground text-sm">
							{new Date(realPayload.saveDate).toLocaleString()}
						</p>
					</div>
				</div>
      </div>
    );
  }
  return null;
};
