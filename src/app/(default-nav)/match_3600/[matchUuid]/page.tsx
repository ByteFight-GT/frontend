"use client";

import React from "react";
import Renderer from "../components/Renderer";
import { useSearchParams, useParams } from "next/navigation";

export default function MatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const teamOne = searchParams.get("teamOne");
  const teamTwo = searchParams.get("teamTwo");
  const playerOrder = searchParams.get("playerOrder");
  const matchStatus = searchParams.get("matchStatus");
  const matchUuid = params.matchUuid;

  return (
    <Renderer
      matchUuid={matchUuid as any}
      playerOrder={playerOrder}
      matchStatus={matchStatus}
      showSelector={false}
      teamOne={teamOne ?? (undefined as any)}
      teamTwo={teamTwo ?? (undefined as any)}
    />
  );
}
