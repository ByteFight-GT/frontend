"use client";

import { EloDisplay } from '@/components/elo-display';
import React from 'react';

type SidePanelMainProps = {
  teamBlueName: string; // team A / 1
  teamBlueUuid: string;
  teamGreenName: string; // team B / 2
  teamGreenUuid: string;
};

export const SidePanelMain = (props: SidePanelMainProps) => {
  return (
    <div>
      <h2>{props.teamBlueName} <EloDisplay value={777} /> </h2>
      <h2>{props.teamGreenName} <EloDisplay value={777} /> </h2>
    </div>
  );
};
