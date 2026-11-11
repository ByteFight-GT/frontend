"use client";

import { MenuIcon } from "lucide-react";
import { Button } from "@/components";
import { useSidebarState } from "../sidebar/SidebarState";

export function SidebarToggleButton() {
  const { toggleCollapsed } = useSidebarState();

  return (
    <Button
      variant="ghost"
      size="icon"
      type="button"
      className="text-2xl"
      aria-label="Toggle sidebar"
      onClick={toggleCollapsed}
    >
      <MenuIcon />
    </Button>
  );
}
