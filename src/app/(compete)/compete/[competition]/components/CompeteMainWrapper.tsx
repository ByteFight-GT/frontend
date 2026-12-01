"use client";

import React from "react";
import type { NotificationDto } from "@/api/model";
import { useCompetition } from "./CompetitionProvider";
import { NotificationBanners } from "@/components/Notifications/NotificationBanners";

type CompeteMainProps = {
  children: React.ReactNode;
  /** Notifications for the current competition only. */
  notifications?: NotificationDto[];
};

export function CompeteMainWrapper({ children, notifications = [] }: CompeteMainProps) {
  const { mainRef } = useCompetition();

  return (
    <main ref={mainRef} className="compete-main-content">
      <NotificationBanners
        notifications={notifications}
        storageKey="bytefight:notifications:dismissedCompeteBanners"
        ariaLabel="Competition announcements"
        className="sticky top-0 z-10"
      />
      <div className="compete-main-inner-spacing">
        {children}
      </div>
    </main>
  );
}
