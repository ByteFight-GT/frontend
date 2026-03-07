import { TournamentMatch } from "../types";
import MatchCardExtra from "./MatchCardExtra";
import { TeamNameHolder } from "./TeamNameHolder";
import React from "react";

type MatchCardProps = {
  data: TournamentMatch;
};

export default function MatchCard(props: MatchCardProps) {

  return (
    <div className="tournament-match-card">
      
      <TeamNameHolder type="assigned" teamName={props.data.teamOneName} />

      <TeamNameHolder type="assigned" teamName={props.data.teamTwoName} />

      <MatchCardExtra {...props.data} />
    </div>
  );
}
