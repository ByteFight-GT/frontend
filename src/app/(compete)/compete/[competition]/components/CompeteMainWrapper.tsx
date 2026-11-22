"use client";

import React from "react";
import { useCompetition } from "./CompetitionProvider";

type CompeteMainProps = {
  children: React.ReactNode;
};

export function CompeteMainWrapper({ children }: CompeteMainProps) {
  const { mainRef } = useCompetition();

  return (
    <main ref={mainRef} className="compete-main-content">
      <div className="compete-main-inner-spacing">
        {children}
      </div>
    </main>
  );
}
