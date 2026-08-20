// app/compete/[competition]/components/CompeteSidebarWrapper.tsx
"use client";

import { useState, ReactNode } from "react";
import { CompeteSidebar } from "./CompeteSidebar";
import { CompeteMobileHeader } from "./CompeteMobileHeader";
import { SessionInfo } from "@/api/get";
import { useIsMobile } from "@/hooks/use-mobile";
import type { CompetitionOption } from "../../competitionOptions";

type CompeteWindowProps = {
  competitionOptions: CompetitionOption[];
  children: ReactNode;
  session: SessionInfo;
};

export function CompeteWindow({
  competitionOptions,
  children,
  session,
}: CompeteWindowProps) {
  const [collapsed, setCollapsed] = useState(false);

  const isMobile = useIsMobile();

  return (
    <div className={
      isMobile? "compete-container-mobile" :
      `compete-container ${collapsed ? "collapsed" : ""}`
    }>
      
      {isMobile?
        <CompeteMobileHeader
          competitionOptions={competitionOptions}
          session={session}
        />
      :
        <CompeteSidebar
          competitionOptions={competitionOptions}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          session={session}
        />
      }

      <div className="compete-content">{children}</div>
    </div>
  );
}
