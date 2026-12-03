"use client";

import { useSyncExternalStore } from "react";

const DEADLINE = new Date("2026-12-03T23:59:00-05:00").getTime();

function subscribe(onChange: () => void) {
  const intervalId = setInterval(onChange, 1000);
  return () => clearInterval(intervalId);
}

function getSnapshot() {
  return Math.max(0, Math.ceil((DEADLINE - Date.now()) / 60_000));
}

function getServerSnapshot() {
  return null;
}

export function CompetitionDeadlineCountdown() {
  const totalMinutes = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (totalMinutes === null) return null;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return (
    <span
      className="mr-3 whitespace-nowrap text-sm font-semibold tabular-nums text-primary"
      title="Competition deadline: Thursday, Dec 3, 2026, 11:59 PM EST"
      role="timer"
      aria-label={`Competition deadline: ${hours} hours and ${minutes} minutes remaining`}
    >
      {hours}h {minutes.toString().padStart(2, "0")}m left for submission
      deadline
    </span>
  );
}
