"use client";

import React from "react";
import { VisualizerProvider } from "@/gamerenderer-cs3600/useVisualizer";
import { MatchPageMain, MatchPageMainProps } from "./MatchPageMain";
import { MatchPageNav } from "../../../MatchPageNav";
import { getRendererKey, RENDERER_KEYS } from "@/utils/gamerenderer";
import { Bf2026MatchView } from "./Bf2026MatchView";

// this only exists so we can wrap in VisualizerProvider lol
export const MatchPageWrapper = (props: MatchPageMainProps) => {
  const rendererKey = getRendererKey(props.matchMetadata.competitionSlug);

  return (
    <main className="flex-grow md:flex md:flex-col md:h-screen md:overflow-hidden">
      <MatchPageNav
        competitionSlug={props.matchMetadata.competitionSlug}
        teamAUuid={props.matchMetadata.teamAUuid}
        teamBUuid={props.matchMetadata.teamBUuid}
      />

      <div className="flex-grow min-h-0 flex-1">
        {rendererKey === RENDERER_KEYS.bf2026 ? (
          <Bf2026MatchView
            gamePGN={props.gamePGN}
            matchMetadata={props.matchMetadata}
            pgnDownloadUrl={props.pgnDownloadUrl}
          />
        ) : (
          <VisualizerProvider>
            <MatchPageMain {...props} />
          </VisualizerProvider>
        )}
      </div>
    </main>
  );
};
