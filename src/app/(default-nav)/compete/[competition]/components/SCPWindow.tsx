// app/compete/[competition]/components/SCPSidebarWrapper.tsx
'use client'

import { useState, ReactNode } from "react";
import { SCPSidebar } from "./SCPSidebar";
import { SessionInfo } from '@/api/get';

type SCPWindowProps = {
  competition: string;
  competitionMap: Record<string, string>;
  children: ReactNode;
  session: SessionInfo;
};

export function SCPWindow({ competition, competitionMap, children, session }: SCPWindowProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`scp-container ${collapsed ? 'collapsed' : ''}`}>
      <SCPSidebar
        competition={competition}
        competitionMap={competitionMap}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        session={session}
      />

      <div className="scp-content">
        {children}
      </div>
    </div>
  );
}
