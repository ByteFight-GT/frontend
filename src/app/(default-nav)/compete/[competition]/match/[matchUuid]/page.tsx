"use client";

import React from "react";
import { OnlineRenderer } from "../components/OnlineRenderer";
import { useSearchParams, useParams } from "next/navigation";
import { useCompetition } from "../../components/CompetitionProvider";

export default function MatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const competition = useCompetition();
  
  const matchUuid = params.matchUuid;
  const slug = competition?.slug; // Ensure we handle case where competition might be null

  // Guard both values
  if (!matchUuid || !slug) {
    return <div>Invalid Match Parameters or Competition not found</div>;
  }

  return (
    <OnlineRenderer
      matchUuid={matchUuid as string}
      slug={slug}
    />
  );
}
