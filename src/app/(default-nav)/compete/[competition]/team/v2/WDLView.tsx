'use client';

import React, { useState, useEffect } from "react";
import './WDLView.css';
import { PublicTeamDto, SelfTeamDto, StatsReason } from "@/api/model";
import { TeamPageCard } from "./Card";
import useSWR from "swr";
import { getAggregateTeamStatsByUuid, getLaddersByCompetition, getTeamStatsByTeamUuidAndLadder} from "@/api/bytefight";


export function WDLView({team} : {team : PublicTeamDto | SelfTeamDto}) {
	const [ladder, setLadder] = useState<string>("All");

	const { data: ladders, isLoading: getLaddersLoading } = useSWR(
		[team.competition.name], 
		([competitionSlug]) => getLaddersByCompetition(competitionSlug)
	);

	
	const { data: aggregateStats, isLoading: aggregateLoading } = useSWR(
		[team.uuid], 
		([uuid]) => getAggregateTeamStatsByUuid(uuid)
		);

	const { data: ladderStats, isLoading: ladderLoading } = useSWR(
		team?.uuid && ladder !== "All" ? [team.uuid, ladder] : null, 
		([uuid, ldr]) => getTeamStatsByTeamUuidAndLadder(uuid, ldr)
	);

	

    const activeStats = ladder === "All" ? aggregateStats : ladderStats;

    const wins = activeStats?.wins ?? 0;
    const draws = activeStats?.draws ?? 0;
    const losses = activeStats?.losses ?? 0;
    const matchesPlayed = activeStats?.matchesPlayed ?? 0;

    const winrate = matchesPlayed > 0 ? (wins / matchesPlayed) * 100 : 0;
    const drawrate = matchesPlayed > 0 ? (draws / matchesPlayed) * 100 : 0;
    const lossrate = matchesPlayed > 0 ? (losses / matchesPlayed) * 100 : 0;


	useEffect
	return (
		<TeamPageCard title="Record">
			<div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    Match Type Filter
                </h3>
                <select 
                    value={ladder} 
                    onChange={(e) => setLadder(e.target.value)}
                    disabled={getLaddersLoading}
                    className="bg-secondary text-secondary-foreground border rounded px-2 py-1 text-sm outline-none"
                >
                    <option value="All">All</option>
                    
                    {ladders?.map((l) => (
                        <option key={l.ladder} value={l.ladder}>
                            {l.ladder}
                        </option>
                    ))}
                </select>
            </div>
			
			<div className="flex lg:flex-row flex-col-reverse gap-2 justify-between mb-2">
				<div className="lg:text-left text-center">
					<div className="lg:text-3xl text-2xl font-bold">
						<span className="wdl-label-text wins">{activeStats?.wins}W</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text draws">{activeStats?.draws}D</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text losses">{activeStats?.losses}L</span>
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
						{matchesPlayed}
					</div>

					<div className="text-xl font-medium text-muted-foreground">
						Matches
					</div>
				</div>
			</div>
			
			<div className="wdl-line-container">
				{(matchesPlayed > 0) ? (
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
