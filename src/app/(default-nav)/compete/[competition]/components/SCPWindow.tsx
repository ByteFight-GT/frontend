// app/compete/[competition]/components/SCPSidebarWrapper.tsx
"use client";

import { useState, ReactNode } from "react";
import { SCPSidebar } from "./SCPSidebar";
import { SessionInfo } from "@/api/get";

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

  return (
    <div className={`scp-container ${collapsed ? "collapsed" : ""}`}>
      <SCPSidebar
        competitionMap={competitionMap}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        session={session}
      />

      <div className="scp-content">{children}</div>
    </div>
  );
}
