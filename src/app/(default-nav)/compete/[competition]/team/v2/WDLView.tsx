'use client';

import React, { useState, useEffect } from "react";
import './WDLView.css';
import { PublicTeamDto, SelfTeamDto, StatsReason } from "@/api/model";
import { TeamPageCard } from "./Card";
import useSWR from "swr";
import { stats } from "@/api/bytefight";


export function WDLView({team} : {team : PublicTeamDto | SelfTeamDto}) {
	const [reason, setReason] = useState<StatsReason>("ladder");
	
	matches_played = useSWR([team.uuid, reason], ([uuid, reason]) => stats(
		uuid, reason
	)
	)
	const winrate = team.matchesPlayed > 0? 
		(team.numberWins / team.matchesPlayed) * 100 : 0;
	const drawrate = team.matchesPlayed > 0? 
		(team.numberDraws / team.matchesPlayed) * 100 : 0;
	const lossrate = team.matchesPlayed > 0? 
		(team.numberLosses / team.matchesPlayed) * 100 : 0;

	return (
		<TeamPageCard title="Record">
			<div className="flex lg:flex-row flex-col-reverse gap-2 justify-between mb-2">
				<div className="lg:text-left text-center">
					<div className="lg:text-3xl text-2xl font-bold">
						<span className="wdl-label-text wins">{team.numberWins}W</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text draws">{team.numberDraws}D</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text losses">{team.numberLosses}L</span>
					</div>

					<div className="lg:text-xl text-lg font-medium">
						<span className="wdl-label-text wins">{winrate.toFixed(1)}%</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text draws">{drawrate.toFixed(1)}%</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text losses">{lossrate.toFixed(1)}%</span>
					</div>
				</div>

				<div className="lg:block lg:text-right text-center flex gap-2 items-center justify-center">
					<div className="text-3xl font-bold">
						{team.matchesPlayed}
					</div>

					<div className="text-xl font-medium text-muted-foreground">
						Matches
					</div>
				</div>
			</div>
			
			<div className="wdl-line-container">
				{team.matchesPlayed > 0? (
					<>
						<div className="wdl-line-segment wins" style={{width: `${winrate}%`}} />
						<div className="wdl-line-segment draws" style={{width: `${drawrate}%`}} />
						<div className="wdl-line-segment losses" style={{width: `${lossrate}%`}} />
					</> 
				) : (
					<div>
						No matches played yet!
					</div>
				)}
			</div>
		</TeamPageCard>
	);
}
