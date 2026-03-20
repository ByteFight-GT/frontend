import type { TournamentMatch } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";
import { toast } from "sonner";
import { useBracketGameState, useBracketLayout, useBracketUI } from "../useBracket";
import { getDisplayedWins } from "../utils";

type MatchCardProps = {
  data: TournamentMatch;
};


function MatchCardComponent({ data }: MatchCardProps) {
  const { isMatchFullyUnveiled, getUnveiledGameCount, setUnveiledGameCount } = useBracketGameState();
  const { bracketManagerRef } = useBracketLayout();
  const { currentlyViewedMatch, setCurrentlyViewedMatch } = useBracketUI();

  const [displayedTeam1Wins, displayedTeam2Wins] = getDisplayedWins(data, getUnveiledGameCount(data.matchId));

  const isActualMatch = data.teamOneUuid !== null && data.teamTwoUuid !== null;
  const isSelected = currentlyViewedMatch?.matchId === data.matchId;

  const parent1Match = bracketManagerRef.current?.matchIdToParents[data.matchId]?.[1]?.match;
  const parent2Match = bracketManagerRef.current?.matchIdToParents[data.matchId]?.[2]?.match;
  //console.log(`MatchCard ${data.matchId}: parent1=${parent1Match?.matchId} (unveiled=${isMatchFullyUnveiled(parent1Match?.matchId)}), parent2=${parent2Match?.matchId} (unveiled=${isMatchFullyUnveiled(parent2Match?.matchId)}), displayedTeam1Wins=${displayedTeam1Wins}, displayedTeam2Wins=${displayedTeam2Wins}`);

  const allParentsFullyUnveiled = React.useMemo(() => {
    return (!parent1Match || isMatchFullyUnveiled(parent1Match.matchId)) &&
    (!parent2Match || isMatchFullyUnveiled(parent2Match.matchId));
  }, [isMatchFullyUnveiled, parent1Match, parent2Match]);

  const handleOpenDetails = React.useCallback(() => {
    if (!isActualMatch) {
      return;
    }

    if (!allParentsFullyUnveiled) {
      toast.error("Match Results Unknown", {
        description: "All parent matches must be fully determined before viewing this match!",
      });
      return;
    }

    setCurrentlyViewedMatch(data);

    if (getUnveiledGameCount(data.matchId) === -1) {
      setUnveiledGameCount(data.matchId, 0);
    }
  }, [allParentsFullyUnveiled, data, getUnveiledGameCount, isActualMatch, setCurrentlyViewedMatch, setUnveiledGameCount]);

  return (
    <div className={[
      "tournament-match-card",
      allParentsFullyUnveiled? "" : "not-ready",
      isActualMatch ? "" : "nonactual",
      isSelected ? "is-selected" : "",
    ].filter(Boolean).join(" ")}
    role="button"
    tabIndex={0}
    onClick={handleOpenDetails}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpenDetails();
      }
    }}
    aria-label={`Open details for match ${data.matchId}`}>
      {!parent1Match? (
        data.teamOneUuid !== null?
          <TeamNameHolder 
          type="matched" 
          teamName={data.teamOneName!} 
          teamUuid={data.teamOneUuid} 
          score={isActualMatch? displayedTeam1Wins : null} />
        :
          <TeamNameHolder type="bye" score={displayedTeam2Wins} />
      ) : (
        isMatchFullyUnveiled(parent1Match.matchId)? (
          data.teamOneUuid !== null ?
            <TeamNameHolder 
            type="matched" 
            teamName={data.teamOneName!} 
            teamUuid={data.teamOneUuid} 
            score={isActualMatch? displayedTeam1Wins : null} />
          : 
            <TeamNameHolder type="bye" score={displayedTeam1Wins} />
        ) : (
          <div className="tournament-team-name-holder text-muted-foreground">
            ?
          </div>
        )
      )}

      {!parent2Match? (
        data.teamTwoUuid !== null?
          <TeamNameHolder
          type="matched"
          teamName={data.teamTwoName!}
          teamUuid={data.teamTwoUuid}
          score={isActualMatch? displayedTeam2Wins : null} />
        :
          <TeamNameHolder type="bye" score={displayedTeam2Wins} />
      ) : (
        isMatchFullyUnveiled(parent2Match.matchId)? (
          data.teamTwoUuid !== null ?
            <TeamNameHolder
            type="matched"
            teamName={data.teamTwoName!}
            teamUuid={data.teamTwoUuid}
            score={isActualMatch? displayedTeam2Wins : null} />
          :
            <TeamNameHolder type="bye" score={displayedTeam2Wins} />
        ) : (
          <div className="tournament-team-name-holder text-muted-foreground">
            ?
          </div>
        )
      )}

      <hr className="my-2" />

      <MatchCardExtra {...data} />
    </div>
  );
}

const MatchCard = React.memo(MatchCardComponent, (prevProps, nextProps) => {
  // Only re-render if matchId changes (static match data doesn't change)
  return prevProps.data.matchId === nextProps.data.matchId;
});

MatchCard.displayName = 'MatchCard';

export default MatchCard;
