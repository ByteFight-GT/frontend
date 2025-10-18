'use client';

import React from "react";
import { getMyGlickoHistory, getPublicGlickoHistory } from "@/api/get";
import { Line, LineChart, Tooltip, ResponsiveContainer, XAxis, YAxis, Label } from "recharts";
import useSWR from "swr";
import { TeamInfoProps } from "../types";
import './EloHistory.css';

import { TESTDATA_glickoHistory } from "../testdata";

export function EloGraph({ session, teamId, isPublic }: TeamInfoProps) {

	const ratingHistoryURL = React.useMemo(() => (
		isPublic && teamId?
			'/api/v1/team/public/glicko-history?teamId=' + teamId :
			'/api/v1/team/glicko-history'
		), [isPublic, teamId]
	);
	const ratingHistorySWRFetcher = React.useCallback(() => (
		isPublic && teamId? 
			getPublicGlickoHistory(teamId) : 
		session?
			getMyGlickoHistory(session?.access_token) :
		// else:
			Promise.resolve(null)
	), [isPublic, teamId, session]);

	//const { data: glickoHistory } = useSWR(ratingHistoryURL, ratingHistorySWRFetcher);
	
	const glickoHistory = TESTDATA_glickoHistory;
	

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

					<Tooltip animationDuration={0} animationEasing="linear" content={CustomTooltip} />
					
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

const CustomTooltip = ({ active, payload, label }) => {
	if (active && payload && payload.length) {

		return (
			<div className="team-elo-chart-tooltip">
				{payload.map((pld, i) => (
					<div className="team-elo-chart-info-row" key={pld.name}>
						<div>{pld.name}: {pld.value}</div>
					</div>
				))}
			</div>
		);
	}
	return null;
};

