"use client";

import React from "react";

import useSWR from "swr";
import { LeaderboardRow } from "./LeaderboardRow";
import { useTeamStore } from "../../../../team-utils/teamStore";
import { LoadingBlock } from "@/components/loading-block";
import { ErrorBlock } from "@/components/error-block";
import { useCompetition } from "../../components/CompetitionProvider";

import {
  getGetLadderLeaderboardByCompetitionUrl,
  getLadderLeaderboardByCompetition,
} from "@/api/bytefight";

type LeaderboardTableProps = {
  ladderSlug: string;
  searchTeamName: string;
};

export function LeaderboardTable(props: LeaderboardTableProps) {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const teamStore = useTeamStore();

  const { data, error } = useSWR(
    competitionSlug && props.ladderSlug
      ? [competitionSlug, props.ladderSlug]
      : null,
    ([competitionSlug, ladderSlug]) =>
      getLadderLeaderboardByCompetition(competitionSlug, ladderSlug),
  );

  // filtering data client-side cuz why not lol
  const renderedData = React.useMemo(() => {
    if (!data) {
      return [];
    }
    const filteredData =
      props.searchTeamName.trim() === ""
        ? data
        : data.filter((team) =>
      team.teamName.toLowerCase().includes(props.searchTeamName.toLowerCase()),
          );

    return filteredData
      .map((team) => ({
        ...team,
        glicko: -team.glicko,
      }))
      .sort((a, b) => b.glicko - a.glicko)
      .map((team, index) => ({
        ...team,
        rank: index + 1,
      }));
  }, [data, props.searchTeamName]);

  const myTeamIdx = React.useMemo(() => {
    if (!renderedData || !teamStore.teams[competitionSlug]) {
      return -1;
    }
    return renderedData.findIndex(
      (team) => team.teamUuid === teamStore.teams[competitionSlug]?.uuid,
    );
  }, [competitionSlug, renderedData, teamStore.teams]);

  // 1=bottom (our row is downward) | 2=top (our row is upward) | 3=none (our row is onscreen)
  const [myRowLocation, setMyRowLocation] = React.useState<
    "bottom" | "top" | "none"
  >("none");
  const myRowElement = React.useRef<HTMLDivElement | null>(null);

  // logic for making curr team's row sticky
  React.useEffect(() => {
    const handleScroll = () => {
      if (!myRowElement.current) {
        return;
      }

      const myRowRect = myRowElement.current.getBoundingClientRect();

      // if we are scrolled above it (sticky-bottom)
      if (myRowRect.top > window.innerHeight - myRowRect.height) {
        //console.log(`sticking to bottom (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
        setMyRowLocation("bottom");

        // if we are scrolled below it (sticky-top)
      } else if (myRowRect.bottom < myRowRect.height) {
        //console.log(`sticking to top (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
        setMyRowLocation("top");

        // we are actually at the correct range (do nothing special)
      } else {
        //console.log(`not sticky (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
        setMyRowLocation("none");
      }
    };

    handleScroll();
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, [error, renderedData, myRowElement]);

  if (error) return <ErrorBlock />;
  if (!data) return <LoadingBlock />;

  return (
    <>
      {myRowLocation === "top" && (
        <div
          className={`
					leaderboard-table-row${teamStore.hasTeam(competitionSlug) ? "" : "-no-scrim"}
					sticky-lb-card sticky-top
				`}
        >
          <LeaderboardRow isMyTeam={true} team={renderedData[myTeamIdx]} />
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
        {renderedData && renderedData.length > 0 ? (
          renderedData.map((team, i) => (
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

      {myRowLocation === "bottom" && (
        <div
          className={`
					leaderboard-table-row${teamStore.hasTeam(competitionSlug) ? "" : "-no-scrim"}
					sticky-lb-card sticky-bottom
				`}
        >
          <LeaderboardRow isMyTeam={true} team={renderedData[myTeamIdx]} />
        </div>
      )}
    </>
  );
}
