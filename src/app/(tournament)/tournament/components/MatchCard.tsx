import type { TournamentMatch, TournamentTeam } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";
import { toast } from "sonner";
import { useBracketGameState, useBracketLayout, useBracketUI } from "../useBracket";

type MatchCardProps = {
  data: TournamentMatch;
  onClick?: (match: TournamentMatch) => void;
};

function getDisplayedWins(match: TournamentMatch, progress: number): [number, number] {
  const finalTeam1Wins = Math.max(0, Math.floor(match.teamWins[0] ?? 0));
  const finalTeam2Wins = Math.max(0, Math.floor(match.teamWins[1] ?? 0));
  const totalPlayedGames = finalTeam1Wins + finalTeam2Wins;

  if (totalPlayedGames <= 0 || progress <= 0) {
    return [0, 0];
  }

  const clampedProgress = Math.min(Math.floor(progress), totalPlayedGames);

  const capTeam1 = clampedProgress < totalPlayedGames && match.winnerTeam === 1
    ? Math.max(0, finalTeam1Wins - 1)
    : finalTeam1Wins;
  const capTeam2 = clampedProgress < totalPlayedGames && match.winnerTeam === 2
    ? Math.max(0, finalTeam2Wins - 1)
    : finalTeam2Wins;

  const minTeam1 = Math.max(0, clampedProgress - capTeam2);
  const maxTeam1 = Math.min(capTeam1, clampedProgress);
  const proportionalTeam1 = Math.round((clampedProgress * finalTeam1Wins) / totalPlayedGames);
  const displayedTeam1Wins = Math.min(maxTeam1, Math.max(minTeam1, proportionalTeam1));
  const displayedTeam2Wins = clampedProgress - displayedTeam1Wins;

  return [displayedTeam1Wins, displayedTeam2Wins];
}

function MatchCardComponent(props: MatchCardProps) {
  const { isMatchUncovered, uncoveredMatchIds } = useBracketGameState();
  const { bracketManagerRef } = useBracketLayout();
  const { setCurrentlyViewedMatch } = useBracketUI();
  const matchHasVisibleTeams = Object.prototype.hasOwnProperty.call(uncoveredMatchIds, props.data.matchId);
  const unveiledGameCount = uncoveredMatchIds[props.data.matchId] ?? 0;
  const [displayedTeam1Wins, displayedTeam2Wins] = getDisplayedWins(props.data, unveiledGameCount);

  const team1 = props.data.teams[0];
  const team2 = props.data.teams[1];

  const teamSlot1Type = team1 === null ? "bye" : "matched";
  const teamSlot2Type = team2 === null ? "bye" : "matched";

  const isActualMatch = teamSlot1Type === "matched" && teamSlot2Type === "matched";

  const handleOpenDetails = React.useCallback(() => {
    if (!isActualMatch) {
      return;
    }

    const parentRefs = bracketManagerRef.current?.matchIdToParents[props.data.matchId] ?? [];
    const allParentsUncovered = parentRefs.every((parentRef) => {
      // we dont gaf about whether it comes from upper bracket or anything,
      // as long as its parents arent viewed then we disallow viewing this
      return isMatchUncovered(parentRef.match.matchId);
    });

    if (!allParentsUncovered) {
      toast.error("Match Results Unknown", {
        description: "All parent matches must be fully determined before viewing this match!",
      });
      return;
    }

    setCurrentlyViewedMatch(props.data);
    props.onClick?.(props.data);
  }, [bracketManagerRef, isActualMatch, isMatchUncovered, props, setCurrentlyViewedMatch]);

  return (
    <div
      className={isActualMatch?
        'tournament-match-card'
      :
        'tournament-match-card nonactual'
      }
      role="button"
      tabIndex={0}
      onClick={handleOpenDetails}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDetails();
        }
      }}
      aria-label={`Open details for match ${props.data.matchId}`}
    >
      {matchHasVisibleTeams ? (
        <>
          {teamSlot1Type === "matched"?
            <TeamNameHolder type="matched" teamName={(team1 as TournamentTeam).teamName} teamUuid={(team1 as TournamentTeam).teamUuid} score={displayedTeam1Wins} />
          : 
            <TeamNameHolder type={teamSlot1Type} score={displayedTeam1Wins} />
          }

          {teamSlot2Type === "matched"?
            <TeamNameHolder type="matched" teamName={(team2 as TournamentTeam).teamName} teamUuid={(team2 as TournamentTeam).teamUuid} score={displayedTeam2Wins} />
          : 
            <TeamNameHolder type={teamSlot2Type} score={displayedTeam2Wins} />
          }
        </>
      ) : (
        <>
          <div className="tournament-team-name-holder">
            <span className="text-muted-foreground">?</span>
          </div>
          <div className="tournament-team-name-holder">
            <span className="text-muted-foreground">?</span>
          </div>
        </>
      )}

      <hr className="my-2" />

      <MatchCardExtra {...props.data} />
    </div>
  );
}

const MatchCard = React.memo(MatchCardComponent, (prevProps, nextProps) => {
  // Only re-render if matchId changes (static match data doesn't change)
  return prevProps.data.matchId === nextProps.data.matchId;
});

MatchCard.displayName = 'MatchCard';

export default MatchCard;
