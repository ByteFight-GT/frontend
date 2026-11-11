"use client";

import { createContext, useContext, useState, type ReactNode } from "react";


type SidebarState = {
  collapsed: boolean;
  toggleCollapsed: () => void;
};
const SidebarStateContext = createContext<SidebarState | null>(null);


export function SidebarStateProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <SidebarStateContext.Provider
      value={{
        collapsed,
        toggleCollapsed: () => setCollapsed((current) => !current),
      }}
    >
      {children}
    </SidebarStateContext.Provider>
  );
}

export function useSidebarState() {
  const state = useContext(SidebarStateContext);

  if (!state) {
    throw new Error("useSidebarState must be used within SidebarStateProvider");
  }

  return state;
}
