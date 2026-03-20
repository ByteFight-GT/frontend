"use client";

import React from "react";
import { TournamentMatch } from "../types";

export default function MatchCardExtra(props: TournamentMatch) {
  return (
    <p className="text-sm text-muted-foreground">
      Round {props.roundNumber} - BO{props.seriesLength}
    </p>
  );
}
