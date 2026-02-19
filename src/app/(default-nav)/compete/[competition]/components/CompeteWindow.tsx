// app/compete/[competition]/components/CompeteSidebarWrapper.tsx
"use client";

import { useState, ReactNode } from "react";
import { CompeteSidebar } from "./CompeteSidebar";
import { CompeteMobileHeader } from "./CompeteMobileHeader";
import { SessionInfo } from "@/api/get";
import { useIsMobile } from "@/hooks/use-mobile";

type CompeteWindowProps = {
  competitionMap: Record<string, string>;
  children: ReactNode;
  session: SessionInfo;
};

export function CompeteWindow({
  competitionMap,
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
          competitionMap={competitionMap}
          session={session}
        />
      :
        <CompeteSidebar
          competitionMap={competitionMap}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          session={session}
        />
      }

      <div className="compete-content">{children}</div>
    </div>
  );
}
