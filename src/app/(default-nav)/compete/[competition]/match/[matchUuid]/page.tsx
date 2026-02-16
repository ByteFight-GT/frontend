"use client";

import React from "react";
import Renderer from "../components/Renderer";
import { useSearchParams, useParams } from "next/navigation";

export default function MatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const matchStatus = searchParams.get("matchStatus");
  const matchUuid = params.matchUuid;

  return (
    <Renderer
      matchUuid={matchUuid as any}
      matchStatus={matchStatus}
      showSelector={false}
    />
  );
}
