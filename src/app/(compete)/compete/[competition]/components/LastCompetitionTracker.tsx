"use client";

import { useEffect } from "react";
import {
  LAST_COMPETITION_COOKIE,
  LAST_COMPETITION_MAX_AGE,
} from "../../lastCompetition";

/** Remembers the current competition slug in a cookie so /compete can redirect to it. */
export function LastCompetitionTracker({ slug }: { slug: string }) {
  useEffect(() => {
    document.cookie = `${LAST_COMPETITION_COOKIE}=${encodeURIComponent(slug)}; path=/; max-age=${LAST_COMPETITION_MAX_AGE}; samesite=lax`;
  }, [slug]);

  return null;
}
