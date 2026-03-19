import type { TournamentMatch, TournamentTeam } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";

type MatchCardProps = {
  data: TournamentMatch;
};

export default function MatchCard(props: MatchCardProps) {

  const team1 = props.data.teams[0];
  const team2 = props.data.teams[1];

  const teamSlot1Type = team1 === "bye" ? "bye" : team1 === null ? "tbd" : "matched";
  const teamSlot2Type = team2 === "bye" ? "bye" : team2 === null ? "tbd" : "matched";

  return (
    <div className="tournament-match-card">
      
      {teamSlot1Type === "matched"?
        <TeamNameHolder type="matched" teamName={(team1 as TournamentTeam).teamName} teamUuid={(team1 as TournamentTeam).teamUuid} />
      : 
        <TeamNameHolder type={teamSlot1Type} />
      }

      {teamSlot2Type === "matched"?
        <TeamNameHolder type="matched" teamName={(team2 as TournamentTeam).teamName} teamUuid={(team2 as TournamentTeam).teamUuid} />
      : 
        <TeamNameHolder type={teamSlot2Type} />
      }

      <MatchCardExtra {...props.data} />
    </div>
  );
}
