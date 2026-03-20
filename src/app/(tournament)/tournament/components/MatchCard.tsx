import type { TournamentMatch, TournamentTeam } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";
import { useBracket } from "../useBracket";

type MatchCardProps = {
  data: TournamentMatch;
  onClick?: (match: TournamentMatch) => void;
};

export default function MatchCard(props: MatchCardProps) {
  const { isMatchUncovered, setCurrentlyViewedMatch } = useBracket();
  const matchIsUncovered = isMatchUncovered(props.data.matchId);

  const team1 = props.data.teams[0];
  const team2 = props.data.teams[1];
  const team1Score = props.data.teamWins[0] ?? null;
  const team2Score = props.data.teamWins[1] ?? null;

  const teamSlot1Type = team1 === null ? "bye" : "matched";
  const teamSlot2Type = team2 === null ? "bye" : "matched";

  const isActualMatch = teamSlot1Type === "matched" && teamSlot2Type === "matched";

  const handleOpenDetails = () => {
    if (!isActualMatch) {
      // if not an actual match (both sides defined), no popup
      return;
    }

    setCurrentlyViewedMatch(props.data);

    props.onClick?.(props.data);
  };

  // TEMP 2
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
