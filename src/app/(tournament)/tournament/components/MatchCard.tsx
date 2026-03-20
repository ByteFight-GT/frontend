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

  console.log("Rendering MatchCard for matchId", props.data.matchId, "with teams", team1, team2);

  const teamSlot1Type = team1 === "bye" ? "bye" : team1 === null ? "tbd" : "matched";
  const teamSlot2Type = team2 === "bye" ? "bye" : team2 === null ? "tbd" : "matched";

  // TEMP: testing bracket layout
  /*
  return (
    <div style={{
      border: "2px solid yellow",
      backgroundColor: "red",
      width: MATCH_CARD_WIDTH,
      height: MATCH_CARD_HEIGHT,
      fontSize: 20,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      {props.data.matchId}
    </div>
  )
  */

  // TEMP 2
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

  /*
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
  */
}
