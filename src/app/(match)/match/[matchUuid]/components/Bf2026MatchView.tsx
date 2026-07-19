"use client";

import React from "react";
import { GameRenderer } from "@/gamerenderer-bf2026/GameRenderer";
import { GameMatchDto } from "@/api/model";

type Bf2026MatchViewProps = {
  gamePGN: unknown;
  matchMetadata: GameMatchDto;
  pgnDownloadUrl: string;
};

export const Bf2026MatchView = ({
  gamePGN,
  matchMetadata,
  pgnDownloadUrl,
}: Bf2026MatchViewProps) => {
  const onDownloadMatchJson = React.useCallback(() => {
    if (!pgnDownloadUrl) return;
    window.open(pgnDownloadUrl, "_blank", "noopener,noreferrer");
  }, [pgnDownloadUrl]);

  return (
    <GameRenderer
      initialData={gamePGN}
      player1Name={matchMetadata.teamAName}
      player2Name={matchMetadata.teamBName}
      onDownloadMatchJson={onDownloadMatchJson}
    />
  );
};
