"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";


type SidebarState = {
  collapsed: boolean;
  collapse: () => void;
  toggleCollapsed: () => void;
};
const SidebarStateContext = createContext<SidebarState | null>(null);


export function SidebarStateProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(true);
  const collapse = useCallback(() => setCollapsed(true), []);
  const toggleCollapsed = useCallback(
    () => setCollapsed((current) => !current),
    [],
  );

  return (
    <SidebarStateContext.Provider
      value={{
        collapsed,
        collapse,
        toggleCollapsed,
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
