"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

  // only enable the desktop width transition once the initial collapsed state
  // has settled + painted, otherwise the sidebar animates open on every page load
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    if (isMobile === undefined) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAnimated(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [isMobile]);

  const collapsedClass = collapsed ? "collapsed" : "";
  const animatedClass = animated ? "animated" : "";
  const responsiveClass = `compete-${isMobile? "mobile" : "desktop"}-sidebar-container`;

  // the mobile drawer slides fully offscreen, so it always keeps the expanded layout
  return (
    <div className={`${responsiveClass} ${collapsedClass} ${animatedClass}`}>
      <CompeteSidebarList {...props} collapsed={!isMobile && collapsed} />
    </div>
  );
}
