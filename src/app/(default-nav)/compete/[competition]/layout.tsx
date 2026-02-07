'use client';

import { use, useState } from 'react';
import { GenericPage } from "@/components/generic-page";
import { SCPSidebar } from "./components/SCPSidebar";

import './layout.css';

type SCPLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    competition: string;
    subpage?: string;
  }>;
};


export default function SCPLayout({ children, params }: SCPLayoutProps) {
  // const { competition, subpage } = params;
  const { competition, subpage } = use(params);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <GenericPage variant="wide" titleEle={`${competition} - ${subpage ?? 'Overview'}`}>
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
    </GenericPage>
  );
}