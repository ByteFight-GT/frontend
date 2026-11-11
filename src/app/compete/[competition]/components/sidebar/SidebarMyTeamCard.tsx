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
		<h3 className="text-sm text-muted-foreground">Team Information</h3>

		<TeamName
		className={`truncate ${team.name.length > 18? "text-base" : "text-xl"}`}
		competitionSlug={team.competition.slug}
		teamName={team.name}
		teamUuid={team.uuid}
		teamType={team.type}
		asLink={true}
		showTeamTypeBadge={true} />

		<div className="flex items-center gap-2">
			<EloDisplay value={teamStats.glickoRating} />

			<div className="text-sm font-semibold text-muted-foreground">
				<span className="text-[hsl(var(--win-color))]">{teamStats.wins}W</span>{" "}
				{" / "}
				<span className="text-[hsl(var(--draw-color))]">{teamStats.draws}D</span>{" "}
				{" / "}
				<span className="text-[hsl(var(--loss-color))]">{teamStats.losses}L</span>
			</div>
		</div>

		<p className="truncate text-sm text-muted-foreground">
      Bot: <b>{team.currentSubmissionDTO?.name ?? "No Submission"}</b>
    </p>

    <MiniRatingHistory mostRecent={50} teamUuid={team.uuid} />
  </section>
);
