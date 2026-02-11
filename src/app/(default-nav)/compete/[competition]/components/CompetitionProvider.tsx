"use client";

import React, { createContext, useContext } from "react";
import { CompetitionDto } from "@/api/model";

const CompetitionContext = createContext<CompetitionDto | null>(null);

type CompetitionProviderProps = {
  competition: CompetitionDto;
  children: React.ReactNode;
};

export function CompetitionProvider({
  competition,
  children,
}: CompetitionProviderProps) {
  return (
    <CompetitionContext.Provider value={competition}>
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
