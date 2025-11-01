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

export function EloGraph({ teamUuid, isPublic }: TeamInfoProps) {
	const ratingHistoryURL = React.useMemo(() => (
		isPublic && teamUuid?
			'/api/v1/team/public/glicko-history?teamId=' + teamUuid :
			'/api/v1/team/glicko-history'
		), [isPublic, teamUuid]
	);
	const ratingHistorySWRFetcher = React.useCallback(() => getGlickoHistory(teamUuid), [teamUuid]);

	const { data: glickoHistory } = useSWR(ratingHistoryURL, ratingHistorySWRFetcher);	

	const formattedData = glickoHistory?.map((entry, i) => ({
		i, ...entry,
	}));

	const yAxisRange = React.useMemo(() => {
		if (!glickoHistory || glickoHistory.length === 0) {
			return [0, 1000];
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
		<TeamPageCard title="Elo History" style={{height: '32rem', overflow: 'hidden', width: '100%'}}>
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart margin={{left: 0, right: 0, top: 20, bottom: 60}} data={formattedData}>

					<XAxis dataKey="i">
						<Label value="# Matches Ago" position="insideBottom" offset={-10} />
					</XAxis>

					<YAxis 
					type="number" 
					domain={yAxisRange}
					tickFormatter={tick => tick.toFixed(0)} />

					<Tooltip cursor={{
						stroke: 'hsl(var(--primary))',
						strokeWidth: 1,
						opacity: 0.5,
						strokeDasharray: '8 2',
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
					fillOpacity={0.1}
					stroke="hsl(var(--primary))" 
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
  if (active && payload && payload.length) {
    return (
      <div className="team-elo-chart-tooltip">
        {payload.map((pld, i) => (
          <div className="team-elo-chart-info-row" key={`${pld.name}-${i}`}>
            <div>
							<span className="text-muted-foreground text-sm">{label} Matches Ago</span>
							<br />
              {pld.name}: {pld.value?.toFixed(0)}
            </div>
          </div>
        ))}
      </div>
    );
  }
  return null;
};