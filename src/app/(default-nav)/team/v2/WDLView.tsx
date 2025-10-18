'use client';

import React from "react";
import './WDLView.css';
import { useTeamStore } from "../teamStore";

export function WDLView() {

	const teamStore = useTeamStore();

	const winrate = teamStore.team && teamStore.team.matchesPlayed > 0? 
		(teamStore.team.numberWins / teamStore.team.matchesPlayed) * 100 : 0;
	const drawrate = teamStore.team && teamStore.team.matchesPlayed > 0? 
		(teamStore.team.numberDraws / teamStore.team.matchesPlayed) * 100 : 0;
	const lossrate = teamStore.team && teamStore.team.matchesPlayed > 0? 
		(teamStore.team.numberLosses / teamStore.team.matchesPlayed) * 100 : 0;

	return (
		<div className="team-wdl-container">
			<h2 className="text-xl mb-2">Statistics</h2>

			{teamStore.team && 
				<div className="wdl-stats-container">

					<div className="mb-2">
						<div className="text-4xl font-bold flex justify-between items-center gap-4">
							<div className="wdl-line-labels-container">
								<span className="wdl-label-text wins">{teamStore.team.numberWins}W</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text draws">{teamStore.team.numberDraws}D</span>
								&nbsp;-&nbsp;
								<span className="wdl-label-text losses">{teamStore.team.numberLosses}L</span>
							</div>
							<span>
								{teamStore.team.matchesPlayed}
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
						{teamStore.team.matchesPlayed > 0? (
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
