// app/compete/[competition]/components/SCPSidebarWrapper.tsx
"use client";

import { useState, ReactNode } from "react";
import { SCPSidebar } from "./SCPSidebar";
import { SCPMobileHeader } from "./SCPMobileHeader";
import { SessionInfo } from "@/api/get";
import { useIsMobile } from "@/hooks/use-mobile";

type SCPWindowProps = {
  competitionMap: Record<string, string>;
  children: ReactNode;
  session: SessionInfo;
};

export function SCPWindow({
  competitionMap,
  children,
  session,
}: SCPWindowProps) {
  const [collapsed, setCollapsed] = useState(false);

  const isMobile = useIsMobile();

  return (
    <div className={
      isMobile? "compete-container-mobile" :
      `compete-container ${collapsed ? "collapsed" : ""}`
    }>
      
      {isMobile?
        <SCPMobileHeader
          competitionMap={competitionMap}
          session={session}
        />
      :
        <SCPSidebar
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
