"use client";

import { MenuIcon } from "lucide-react";
import { Button } from "@/components";
import { useSidebarState } from "./SidebarState";

export function SidebarToggleButton() {
  const { toggleCollapsed } = useSidebarState();

  return (
    <Button
      variant="ghost"
      size="icon"
      type="button"
      className="text-xl"
      aria-label="Toggle sidebar"
      onClick={toggleCollapsed}
    >
      <MenuIcon />
    </Button>
  );
}
