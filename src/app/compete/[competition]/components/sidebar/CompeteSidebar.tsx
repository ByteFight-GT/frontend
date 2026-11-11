"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { CompeteSidebarListProps } from "./CompeteSidebarList";
import { CompeteSidebarList } from "./CompeteSidebarList";
import { useSidebarState } from "./SidebarState";


// THIS IS JUST A RESPONSIVE WRAPPER
// FOR THE REAL SIDEBAR WHICH IS IN CompeteSidebarList
export function CompeteSidebar(props: Omit<CompeteSidebarListProps, "collapsed">) {
  const isMobile = useIsMobile(768); // tailwind md
  const pathname = usePathname();
  const { collapsed, setCollapsed } = useSidebarState();

  // collapse when link clicked ON MOBILE
  useEffect(() => {
    if (isMobile) setCollapsed(true);
  }, [isMobile, pathname, setCollapsed]);

  const collapsedClass = collapsed ? "collapsed" : "";
  const responsiveClass = `compete-${isMobile? "mobile" : "desktop"}-sidebar-container`;

  return (
    <div className={`${responsiveClass} ${collapsedClass}`}>
      <CompeteSidebarList {...props} collapsed={collapsed} />
    </div>
  );
}
