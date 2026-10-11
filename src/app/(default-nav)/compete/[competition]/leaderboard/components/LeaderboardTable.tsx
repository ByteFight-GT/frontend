"use client";

import React from "react";

import { LeaderboardRow } from "./LeaderboardRow";
import { useTeamStore } from "../../../../team-utils/teamStore";
import { useCompetition } from "../../components/CompetitionProvider";
import type { LeaderboardDto } from "@/api/model";

type LeaderboardTableProps = {
  rows: LeaderboardDto[];
};

export function LeaderboardTable(props: LeaderboardTableProps) {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const teamStore = useTeamStore();
  const rows = props.rows;

  const myTeamIdx = React.useMemo(() => {
    if (!teamStore.teams[competitionSlug]) {
      return -1;
    }
    return rows.findIndex(
      (team) => team.teamUuid === teamStore.teams[competitionSlug]?.uuid,
    );
  }, [competitionSlug, rows, teamStore.teams]);

  const [myRowLocation, setMyRowLocation] = React.useState<
    "bottom" | "top" | "none"
  >("none");
  const myRowElement = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!myRowElement.current) {
        return;
      }

      const myRowRect = myRowElement.current.getBoundingClientRect();

      if (myRowRect.top > window.innerHeight - myRowRect.height) {
        setMyRowLocation("bottom");
      } else if (myRowRect.bottom < myRowRect.height) {
        setMyRowLocation("top");
      } else {
        setMyRowLocation("none");
      }
    };

    handleScroll();
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, [rows]);

  const myTeam = myTeamIdx >= 0 ? rows[myTeamIdx] : null;

  return (
    <>
      {myRowLocation === "top" && myTeam && (
        <div
          className={`
          leaderboard-table-row${teamStore.hasTeam(competitionSlug) ? "" : "-no-scrim"}
          sticky-lb-card sticky-top
        `}
        >
          <LeaderboardRow isMyTeam={true} team={myTeam} />
        </div>
      )}

      <div className="leaderboard-table">
        <div className="leaderboard-table-row font-bold text-primary">
          <div>Rank</div>
          <div>Elo</div>
          <div>Team</div>
          <div>Quote</div>
          {teamStore.hasTeam(competitionSlug) && <div>Scrimmage</div>}
        </div>
        {rows.length > 0 ? (
          rows.map((team, i) => (
            <div
              key={team.teamUuid}
              ref={i === myTeamIdx ? myRowElement : null}
              className={`
              leaderboard-table-row${teamStore.hasTeam(competitionSlug) ? "" : "-no-scrim"}
              ${i === myTeamIdx ? "my-lb-card " : ""}
              ${team.type === "ta_bot" ? "ta-lb-card" : ""}
              border-t border-border
            `}
            >
              <LeaderboardRow team={team} isMyTeam={i === myTeamIdx} />
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No teams found
          </div>
        )}
      </div>

      {myRowLocation === "bottom" && myTeam && (
        <div
          className={`
          leaderboard-table-row${teamStore.hasTeam(competitionSlug) ? "" : "-no-scrim"}
          sticky-lb-card sticky-bottom
        `}
        >
          <LeaderboardRow isMyTeam={true} team={myTeam} />
        </div>
      )}
    </>
  );
}
