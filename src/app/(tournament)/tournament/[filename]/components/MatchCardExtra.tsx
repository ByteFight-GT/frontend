"use client";

import React from "react";
import { TournamentMatch } from "../../types";

export default function MatchCardExtra(props: TournamentMatch) {
  return (
    <p className="text-sm text-muted-foreground">
      <b>Match {props.matchId}</b> &middot; Round {props.roundNumber+1} &middot; BO{props.seriesLength}
    </p>
  );
}
