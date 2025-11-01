'use client';

import React from "react";
import { AreaChart, Tooltip, ResponsiveContainer, XAxis, YAxis, Label, TooltipProps, Area } from "recharts";
import useSWR from "swr";
import { getGlickoHistory } from "@/api/bytefight";
import { TeamInfoProps } from "../types";
import './EloHistory.css';
import { TeamPageCard } from "./Card";

/** how much the rating chart y-axis extends outward past min/max rating (in elo) */
const Y_AXIS_PADDING = 50; 

/** idk lmao, just setting this for if theres no matches ig. (doesnt rlly matter) */
const DEFAULT_AXIS_RANGE = [0, 1000];

export function EloGraph({ teamUuid }: TeamInfoProps) {

	// WTF??? passing in teamUuid works here, but doing any other string causes it to break.. ??????
	const { data: glickoHistory } = useSWR(teamUuid, () => getGlickoHistory(teamUuid));

	const formattedData = glickoHistory?.map((entry, i) => ({
		i, ...entry,
	}));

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
			[0, 1000] : 
			[minRating - Y_AXIS_PADDING, maxRating + Y_AXIS_PADDING];
	}, [glickoHistory]);

	if (!glickoHistory) {
		return <div>Loading...</div>;
	}   

	return (
		<TeamPageCard title="Elo History" style={{height: '32rem'}}>
			<ResponsiveContainer>
				<AreaChart margin={{left: -10, top: 10, bottom: 20}} data={formattedData}>

					<XAxis dataKey="i">
						<Label value="# of Matches Ago" position="insideBottom" offset={-10} />
					</XAxis>

					<YAxis 
					type="number" 
					domain={yAxisRange}
					tickFormatter={tick => tick.toFixed(0)} />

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

					<Area 
					animationDuration={0}
					type="linear" 
					dataKey="glicko" 
					fill="hsl(var(--primary))"
					stroke="hsl(var(--primary))" 
					fillOpacity={0.1}
					strokeWidth={2}
					dot={false} />
				</AreaChart>
			</ResponsiveContainer>
		</TeamPageCard>
	);
}

/**
 * Thing that shows up when you hover over the elo graph
 */
const CustomTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload, label }) => {
  if (active && payload?.length) {

		const realPayload = payload[0].payload;

    return (
      <div className="team-elo-chart-tooltip">
				<div className="team-elo-chart-info-row" key={`${realPayload.name}-${label}`}>
					<div>
						<p className="text-primary text-xl font-semibold">
							{Math.round(realPayload.glicko)}
						</p>
						<p className="text-muted-foreground text-sm">
							{label} Matches Ago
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