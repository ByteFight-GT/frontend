"use client";

import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { LeaderboardCardMobile } from "./LeaderboardCardMobile";
import { useCompetition } from "../../../components/CompetitionProvider";
import type { LeaderboardDto } from "@/api/model";

type LeaderboardMobileProps = {
  rows: LeaderboardDto[];
};

export const LeaderboardMobile = (props: LeaderboardMobileProps) => {
  const teamStore = useTeamStore();
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const rows = props.rows;

  const myTeamUuid = teamStore.teams[competitionSlug]?.uuid;

  return (
    <div className="flex flex-col w-full border-b border-border">
      {rows.length > 0 ? (
        rows.map((team) => (
          <LeaderboardCardMobile
            key={team.teamUuid}
            team={team}
            isMyTeam={team.teamUuid === myTeamUuid}
          />
        ))
      ) : (
        <div className="w-full text-center py-8 text-muted-foreground">
          No teams found
        </div>
      )}
    </div>
  );
};
