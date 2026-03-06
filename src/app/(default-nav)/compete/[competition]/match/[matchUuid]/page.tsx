"use client";

import React from "react";
import { OnlineRenderer } from "../components/OnlineRenderer";
import MatchRenderer from "../old_components/Renderer";
import { useParams } from "next/navigation";
import { useCompetition } from "../../components/CompetitionProvider";

const CHICKEN_RENDERER_SLUGS = new Set(["cs3600_fa2025"]);

type MatchRendererType = "chicken" | "bf2026";

function getRendererType(competitionSlug: string): MatchRendererType {
  if (CHICKEN_RENDERER_SLUGS.has(competitionSlug)) {
    return "chicken";
  }

  return "bf2026";
}

export default function MatchPage() {
  const params = useParams();
  const competition = useCompetition();
  const matchUuid = params.matchUuid;
  const rendererType = getRendererType(competition.slug);
  let matchLogSlug = "game_log";
  if (rendererType === "chicken") {
    matchLogSlug = "match_log";
  }

  if (!matchUuid) {
    return <div>Invalid Match Parameters</div>;
  }

  if (rendererType === "chicken") {
    return (
      <MatchRenderer
        matchUuid={matchUuid as string}
        matchLogSlug={matchLogSlug}
        showSelector={false}
      />
    );
  }

  return <OnlineRenderer matchUuid={matchUuid as string} slug={matchLogSlug} />;
}
