'use client';

import React, { useState } from "react";
import './WDLView.css';
import { CompetitionDto, PublicTeamDto } from "@/api/model";
import useSWR from "swr";
import { getAggregateTeamStatsByUuid, getLaddersByCompetition, getTeamStatsByTeamUuidAndLadder } from "@/api/bytefight";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components";


type WDLViewTeam = Pick<PublicTeamDto, "uuid"> & { competition: Pick<CompetitionDto, "slug"> };

export function WDLView({team} : {team : WDLViewTeam}) {
	const [ladder, setLadder] = useState<string>("all");

	const { data: ladders } = useSWR(
		[team.competition.slug],
		([competitionSlug]) => getLaddersByCompetition(competitionSlug)
	);

	const { data: aggregateStats } = useSWR(
		[team.uuid], 
		([uuid]) => getAggregateTeamStatsByUuid(uuid)
		);

	const { data: ladderStats } = useSWR(
		ladder !== "all" ? [team.uuid, ladder] : null,
		([uuid, ldr]) => getTeamStatsByTeamUuidAndLadder(uuid, ldr)
	);

	const activeStats = ladder === "all" ? aggregateStats : ladderStats;

    const wins = activeStats?.wins ?? 0;
    const draws = activeStats?.draws ?? 0;
    const losses = activeStats?.losses ?? 0;
    const matchesPlayed = activeStats?.matchesPlayed ?? 0;

    const winrate = matchesPlayed > 0 ? (wins / matchesPlayed) * 100 : 0;
    const drawrate = matchesPlayed > 0 ? (draws / matchesPlayed) * 100 : 0;
    const lossrate = matchesPlayed > 0 ? (losses / matchesPlayed) * 100 : 0;


	return (
		<div className="w-full">
			<div className="font-mono flex lg:flex-row flex-col-reverse gap-2 justify-between mb-2">
				<div className="lg:text-left text-center text-muted-foreground">
					<div className="lg:text-2xl text-xl font-bold">
						<span className="wdl-label-text wins">{wins}W</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text draws">{draws}D</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text losses">{losses}L</span>
					</div>

					<div className="lg:text-xl text-lg font-medium">
						<span className="wdl-label-text wins">{winrate.toFixed(1)}%</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text draws">{drawrate.toFixed(1)}%</span>
						&nbsp;-&nbsp;
						<span className="wdl-label-text losses">{lossrate.toFixed(1)}%</span>
					</div>
				</div>

				<div className="flex lg:flex-col lg:justify-end justify-center lg:items-end items-center gap-x-2">
					<Select value={ladder} onValueChange={(e) => setLadder(e)}>
						<SelectTrigger className="text-xs w-48 overflow-x-hidden truncate">
							<SelectValue placeholder={ladder || "Type..."} />
						</SelectTrigger>
						<SelectContent className="text-xs">
							<SelectItem key={"all"} value={"all"}>
								{"All matches"}
							</SelectItem>
							{ladders?.map((l) => (
								<SelectItem key={l.ladder} value={l.ladder}>
									{l.ladder}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<span className="text-sm text-muted-foreground">
						{activeStats?.matchesPlayed ?? 0} matches
					</span>
				</div>
			</div>
			
			<div className="wdl-line-container">
				{(matchesPlayed > 0) ? (
					<>
						<div className="wdl-line-segment wins" style={{width: `${winrate}%`}} />
						<div className="wdl-line-segment draws" style={{width: `${drawrate}%`}} />
						<div className="wdl-line-segment losses" style={{width: `${lossrate}%`}} />
					</> 
				) : null}
			</div>
		</div>
	);
}
