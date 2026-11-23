"use client";

import React from "react";
import { SearchFilter } from "@/components";
import { useIsMobile } from "@/hooks/use-mobile";
import { LeaderboardTable } from "./LeaderboardTable";
import { LeaderboardMobile } from "./mobile/LeaderboardMobile";

export default function LeaderboardMain() {
  const [searchTeamName, setSearchTeamName] = React.useState("");
  const isMobile = useIsMobile();

  return (
    <div>
      <h1 className="compete-subpage-header">Leaderboard</h1>

      <SearchFilter
        handleSearch={(val: string) => setSearchTeamName(val)}
        handleClearSearch={() => setSearchTeamName("")}
      />
      <br />
      {isMobile ?
				<LeaderboardMobile searchTeamName={searchTeamName} ladderSlug="ranked"/>
				:
      <LeaderboardTable searchTeamName={searchTeamName} ladderSlug="ranked" />
      }
    </div>
  );
}

