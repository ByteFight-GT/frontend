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

function MatchCardComponent(props: MatchCardProps) {
  const { isMatchUncovered } = useBracketGameState();
  const { bracketManagerRef } = useBracketLayout();
  const { setCurrentlyViewedMatch } = useBracketUI();
  const matchIsUncovered = isMatchUncovered(props.data.matchId);

  const team1 = props.data.teams[0];
  const team2 = props.data.teams[1];
  const team1Score = props.data.teamWins[0] ?? null;
  const team2Score = props.data.teamWins[1] ?? null;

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
      {matchIsUncovered ? (
        <>
          {teamSlot1Type === "matched"?
            <TeamNameHolder type="matched" teamName={(team1 as TournamentTeam).teamName} teamUuid={(team1 as TournamentTeam).teamUuid} score={team1Score} />
          : 
            <TeamNameHolder type={teamSlot1Type} score={team1Score} />
          }

          {teamSlot2Type === "matched"?
            <TeamNameHolder type="matched" teamName={(team2 as TournamentTeam).teamName} teamUuid={(team2 as TournamentTeam).teamUuid} score={team2Score} />
          : 
            <TeamNameHolder type={teamSlot2Type} score={team2Score} />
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
