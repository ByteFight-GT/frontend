"use client";

import React from "react";
import { TournamentMatch } from "../../types";
import { useBracket } from "../../useBracket";
import { CheckIcon, EyeIcon } from "lucide-react";

type MatchCardExtraProps = TournamentMatch & {
  allowSkipping: boolean;
};

export default function MatchCardExtra(props: MatchCardExtraProps) {

  const { getUnveiledGameCount, setUnveiledGameCount } = useBracket();

  const fullyUnveiled = getUnveiledGameCount(props.matchId) >= props.games.length;

  return (
    <p className="text-sm text-muted-foreground">
      {fullyUnveiled?
        <CheckIcon className="text-foreground inline-block align-middle mr-2" />
      :
        <button
        disabled={!props.allowSkipping}
        className="text-lg align-middle mr-2"
        onClick={e => {
          // reveal the full game
          e.stopPropagation();
          setUnveiledGameCount(props.matchId, props.games.length);
        }}>
          <EyeIcon />
        </button>
      }
      <span>
        <b>Match {props.matchId}</b> &middot; Round {props.roundNumber+1} &middot; BO{props.seriesLength}
      </span>
    </p>
  );
}
