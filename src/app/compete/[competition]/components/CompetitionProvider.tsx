"use client";

import React, { createContext, useContext, useRef } from "react";
import type { CompetitionDto, SelfTeamDto } from "@/api/model";

type CompetitionContextValue = {
  competition: CompetitionDto;
  myTeam: SelfTeamDto | null;
  mainRef: React.RefObject<HTMLElement | null>;
};

const CompetitionContext = createContext<CompetitionContextValue | null>(null);

type CompetitionProviderProps = {
  competition: CompetitionDto;
  myTeam: SelfTeamDto | null;
  children: React.ReactNode;
};

export function CompetitionProvider({
  competition,
  myTeam,
  children,
}: CompetitionProviderProps) {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <CompetitionContext.Provider value={{ competition, myTeam, mainRef }}>
      {children}
    </CompetitionContext.Provider>
  );
}

export function useCompetition() {
  const competition = useContext(CompetitionContext);

  if (!competition) {
    throw new Error("useCompetition must be used within CompetitionProvider");
  }

  return competition;
}
