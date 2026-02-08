// app/compete/[competition]/components/SCPSidebarWrapper.tsx
'use client'

import { useState, ReactNode } from "react";
import { SCPSidebar } from "./SCPSidebar";

type SCPWindowProps = {
  competition: string;
  children: ReactNode;
};

export function SCPWindow({ competition, children }: SCPWindowProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`scp-container ${collapsed ? 'collapsed' : ''}`}>
      <SCPSidebar
        competition={competition}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div className="scp-content">
        {children}
      </div>
    </div>
  );
}
