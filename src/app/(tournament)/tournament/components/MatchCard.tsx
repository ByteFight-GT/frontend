import type { TournamentMatch } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";
import { toast } from "sonner";
import { useBracketGameState, useBracketLayout, useBracketUI } from "../useBracket";
import { getDisplayedWins } from "../utils";

type MatchCardProps = {
  data: TournamentMatch;
  onClick?: (match: TournamentMatch) => void;
};



function MatchCardComponent(props: MatchCardProps) {
  const { isMatchUncovered, uncoveredMatchIds } = useBracketGameState();
  const { bracketManagerRef } = useBracketLayout();
  const { setCurrentlyViewedMatch } = useBracketUI();
  const matchHasVisibleTeams = Object.prototype.hasOwnProperty.call(uncoveredMatchIds, props.data.matchId);
  const unveiledGameCount = uncoveredMatchIds[props.data.matchId] ?? 0;
  const [displayedTeam1Wins, displayedTeam2Wins] = getDisplayedWins(props.data, unveiledGameCount);

  const isActualMatch = props.data.teamOneUuid !== null && props.data.teamTwoUuid !== null;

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
          {props.data.teamOneUuid !== null ?
            <TeamNameHolder type="matched" teamName={props.data.teamOneName!} teamUuid={props.data.teamOneUuid} score={displayedTeam1Wins} />
          : 
            <TeamNameHolder type="bye" score={displayedTeam1Wins} />
          }

          {props.data.teamTwoUuid !== null ?
            <TeamNameHolder type="matched" teamName={props.data.teamTwoName!} teamUuid={props.data.teamTwoUuid} score={displayedTeam2Wins} />
          : 
            <TeamNameHolder type="bye" score={displayedTeam2Wins} />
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
