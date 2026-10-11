"use client";

import React from "react";
import { ArrowNav, ErrorBlock, LoadingBlock, SearchFilter } from "@/components";
import { useIsMobile } from "@/hooks/use-mobile";
import { LeaderboardTable } from "./LeaderboardTable";
import { LeaderboardMobile } from "./mobile/LeaderboardMobile";
import { useLeaderboard } from "./useLeaderboard";

const LADDER_SLUG = "ranked";

export default function LeaderboardMain() {
  const [searchTeamName, setSearchTeamName] = React.useState("");
  const isMobile = useIsMobile();
  const board = useLeaderboard(LADDER_SLUG, searchTeamName);

  return (
    <div>
      <SearchFilter
        handleSearch={(val: string) => setSearchTeamName(val)}
        handleClearSearch={() => setSearchTeamName("")}
      />
      <br />
      {board.error && !board.rows ? (
        <ErrorBlock />
      ) : !board.rows ? (
        <LoadingBlock />
      ) : isMobile ? (
        <LeaderboardMobile rows={board.rows} />
      ) : (
        <LeaderboardTable rows={board.rows} />
      )}
      {board.paginated && board.rows && (
        <div className="mt-4">
          <ArrowNav
            allowJump
            index={board.page}
            setIndex={board.setPage}
            pages={board.totalPages}
            disableInput={board.isValidating}
            disableLeft={board.isValidating}
            disableRight={board.isValidating}
          />
        </div>
      )}
    </div>
  );
}
