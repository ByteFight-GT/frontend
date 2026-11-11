"use client";

import type { SelfTeamDto, TeamStatsDto } from "@/api/model";
import { EloDisplay, TeamName } from "@/components";
import { MiniRatingHistory } from "./MiniRatingHistory";

type SidebarMyTeamCardProps = {
  team: SelfTeamDto;
  teamStats: TeamStatsDto;
};

export const SidebarMyTeamCard = ({
  team,
  teamStats,
}: SidebarMyTeamCardProps) => (
  <section className="p-2">
		<h3 className="text-sm text-muted-foreground">My Team</h3>

		<div className="text-xl flex items-center gap-2">
			<TeamName
			className="truncate"
			competitionSlug={team.competition.slug}
			teamName={team.name}
			teamUuid={team.uuid}
			teamType={team.type}
			asLink={true}
			showTeamTypeBadge={true} />

			<EloDisplay value={teamStats.glickoRating} />
		</div>

		<div className="font-medium text-muted-foreground">
			<span className="text-[hsl(var(--win-color))]">{teamStats.wins}W</span>{" "}
			{" / "}
			<span className="text-[hsl(var(--draw-color))]">{teamStats.draws}D</span>{" "}
			{" / "}
			<span className="text-[hsl(var(--loss-color))]">{teamStats.losses}L</span>
		</div>

		<p className="truncate text-sm text-muted-foreground">
      Bot: <b>{team.currentSubmissionDTO?.name ?? "No Submission"}</b>
    </p>

    <MiniRatingHistory mostRecent={50} teamUuid={team.uuid} />
  </section>
);
