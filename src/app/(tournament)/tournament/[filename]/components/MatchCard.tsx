import type { TournamentMatch } from "../../types";
import MatchCardExtra from "./MatchCardExtra";
import { MatchCardTeams } from "./MatchCardTeams";
import React from "react";
import { toast } from "sonner";
import { useBracketGameState, useBracketLayout, useBracketUI } from "../../useBracket";
import { calcScores } from "../../utils";

type MatchCardProps = {
  data: TournamentMatch;
};


function MatchCardComponent({ data }: MatchCardProps) {
  const { isMatchAndParentsFullyUnveiled, getUnveiledGameCount, setUnveiledGameCount } = useBracketGameState();
  const { bracketManagerRef } = useBracketLayout();
  const { currentlyViewedMatch, setCurrentlyViewedMatch } = useBracketUI();

  const [displayedTeam1Wins, displayedTeam2Wins] = calcScores(data, getUnveiledGameCount(data.matchId));

  const hasByes = data.teamOneUuid !== null && data.teamTwoUuid !== null;
  const isSelected = currentlyViewedMatch?.matchId === data.matchId;

  const parent1Match = bracketManagerRef.current?.matchIdToParents[data.matchId]?.[1]?.match;
  const parent2Match = bracketManagerRef.current?.matchIdToParents[data.matchId]?.[2]?.match;
  //console.log(`MatchCard ${data.matchId}: parent1=${parent1Match?.matchId} (unveiled=${isMatchAndParentsFullyUnveiled(parent1Match?.matchId)}), parent2=${parent2Match?.matchId} (unveiled=${isMatchAndParentsFullyUnveiled(parent2Match?.matchId)}), displayedTeam1Wins=${displayedTeam1Wins}, displayedTeam2Wins=${displayedTeam2Wins}`);

  const allParentsFullyUnveiled = React.useMemo(() => {
    return (!parent1Match || isMatchAndParentsFullyUnveiled(parent1Match.matchId)) &&
    (!parent2Match || isMatchAndParentsFullyUnveiled(parent2Match.matchId));
  }, [isMatchAndParentsFullyUnveiled, parent1Match, parent2Match]);

  const handleOpenDetails = React.useCallback(() => {
    if (!hasByes) {
      return;
    }

    if (!allParentsFullyUnveiled) {
      toast.error("Match Results Hidden", {
        description: "All parent matches must be fully unveiled before viewing this match!",
      });
      return;
    }

    setCurrentlyViewedMatch(data);

    if (getUnveiledGameCount(data.matchId) === -1) {
      setUnveiledGameCount(data.matchId, 0);
    }
  }, [allParentsFullyUnveiled, data, getUnveiledGameCount, hasByes, setCurrentlyViewedMatch, setUnveiledGameCount]);


  return (
    <div className={[
      "tournament-match-card",
      allParentsFullyUnveiled? "" : "not-ready",
      hasByes ? "" : "has-byes",
      isSelected ? "is-selected" : "",
    ].filter(Boolean).join(" ")}
    onClick={handleOpenDetails}>

      <MatchCardTeams
      data={data}
      hasByes={hasByes}
      displayedTeam1Wins={displayedTeam1Wins}
      displayedTeam2Wins={displayedTeam2Wins}
      parent1Match={parent1Match}
      parent2Match={parent2Match} />

      <div className="px-3">
        <hr className="my-2" />

        <MatchCardExtra allowSkipping={allParentsFullyUnveiled} {...data} />
      </div>

    </div>
  );
}

const MatchCard = React.memo(MatchCardComponent, (prevProps, nextProps) => {
  // Only re-render if matchId changes (static match data doesn't change)
  return prevProps.data.matchId === nextProps.data.matchId;
});

MatchCard.displayName = 'MatchCard';

export default MatchCard;
