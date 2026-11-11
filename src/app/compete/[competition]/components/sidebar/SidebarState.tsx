"use client";


import { useIsMobile } from "@/hooks/use-mobile";
import React from "react";


type SidebarState = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
};
const SidebarStateContext = React.createContext<SidebarState | null>(null);


export function SidebarStateProvider({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const initialized = React.useRef(false);
  const [collapsed, setCollapsed] = React.useState(true);
  
  // react is trash and isMobile might take a bit
  // to actually figure out its value, so update it once that happens
  React.useEffect(() => {
    if (isMobile !== undefined && !initialized.current) {
      setCollapsed(isMobile); // collapse on mobile, expand on desktop
      initialized.current = true;
    }
  }, [isMobile]);

  return (
    <SidebarStateContext.Provider
      value={{
        collapsed,
        setCollapsed,
      }}
    >
      {children}
    </SidebarStateContext.Provider>
  );
}

export function useSidebarState() {
  const state = React.useContext(SidebarStateContext);

  if (!state) {
    throw new Error("useSidebarState must be used within SidebarStateProvider");
  }

  return state;
}
