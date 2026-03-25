"use client";

import React from 'react';

type MatchPageWrapperProps = {
  gamePGN: string;
  teamBlueName: string; // team A / 1
  teamGreenName: string; // team B / 2
};

export const MatchPageWrapper = (props: MatchPageWrapperProps) => {
  return (
    <div>
      temp: teams: {props.teamBlueName} vs {props.teamGreenName}
    </div>
  );
};
