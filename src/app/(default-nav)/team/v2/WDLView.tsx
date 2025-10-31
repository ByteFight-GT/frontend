'use client';

import React from "react";
import './WDLView.css';
import { useTeamStore } from "../teamStore";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";

export function WDLView({team} : {team : PublicTeamDto | SelfTeamDto}) {
	const winrate = team && team.matchesPlayed > 0? 
		(team.numberWins / team.matchesPlayed) * 100 : 0;
	const drawrate = team && team.matchesPlayed > 0? 
		(team.numberDraws / team.matchesPlayed) * 100 : 0;
	const lossrate = team && team.matchesPlayed > 0? 
		(team.numberLosses / team.matchesPlayed) * 100 : 0;

	return (
		<div className="team-wdl-container">
			<h2 className="text-xl mb-2">Statistics</h2>

			{team && 
				<div className="wdl-stats-container">

					<div className="mb-2">
						<div className="text-4xl font-bold flex justify-between items-center gap-4">
							<div className="wdl-line-labels-container">
								<span className="wdl-label-text wins">{team.numberWins}W</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text draws">{team.numberDraws}D</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text losses">{team.numberLosses}L</span>
							</div>
							<span>
								{team.matchesPlayed}
							</span>
						</div>

						<div className="text-xl font-medium flex justify-between items-center gap-4">
							<div className="wdl-line-labels-container small">
								<span className="wdl-label-text wins">{winrate.toFixed(1)}%</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text draws">{drawrate.toFixed(1)}%</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text losses">{lossrate.toFixed(1)}%</span>
							</div>
							<span className="text-muted-foreground">
								Matches
							</span>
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
				</div>
			}
		</div>
	);
}
