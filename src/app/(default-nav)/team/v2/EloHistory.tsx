'use client';

import React from "react";
import { Line, LineChart, Tooltip, ResponsiveContainer, XAxis, YAxis, Label, TooltipProps } from "recharts";
import useSWR from "swr";
import { TeamInfoProps } from "../types";
import './EloHistory.css';

import { getGlickoHistory } from "@/api/bytefight";

export function EloGraph({ teamUuid, isPublic }: TeamInfoProps) {
	const ratingHistoryURL = React.useMemo(() => (
		isPublic && teamUuid?
			'/api/v1/team/public/glicko-history?teamId=' + teamUuid :
			'/api/v1/team/glicko-history'
		), [isPublic, teamUuid]
	);
	const ratingHistorySWRFetcher = React.useCallback(() => getGlickoHistory(teamUuid), [teamUuid]);

	const { data: glickoHistory } = useSWR(ratingHistoryURL, ratingHistorySWRFetcher);	
	if (!glickoHistory) return <div>Loading...</div>;   

	const formattedData = glickoHistory.map((entry, i) => ({
		i,
		...entry,
	}));

	return (
		<div className="team-elo-history-container">
			<h2 className="text-xl mb-2">Rating History</h2>
			<ResponsiveContainer width="100%" height="100%">
				<LineChart margin={{left: 0, right: 0, top: 20, bottom: 60}} data={formattedData}>

					<XAxis reversed dataKey="i">
						<Label value="# Matches Ago" position="insideBottom" offset={-10} />
					</XAxis>
					<YAxis />

					<Tooltip animationDuration={0} animationEasing="linear" content={<CustomTooltip />} />
					
					<Line 
					animationDuration={0}
					type="linear" 
					dataKey="glicko" 
					stroke="#3b82f6" 
					strokeWidth={2}
					dot={false} />
				</LineChart>
			</ResponsiveContainer>
		</div>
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