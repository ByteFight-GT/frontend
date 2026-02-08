// app/compete/[competition]/components/SCPSidebarWrapper.tsx
'use client'

import { useState, ReactNode } from "react";
import { SCPSidebar } from "./SCPSidebar";
import { SessionInfo } from '@/api/get';

type SCPWindowProps = {
  competition: string;
  children: ReactNode;
  session: SessionInfo;
};

export function SCPWindow({ competition, children, session }: SCPWindowProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`scp-container ${collapsed ? 'collapsed' : ''}`}>
      <SCPSidebar
        competition={competition}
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
