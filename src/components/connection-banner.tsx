"use client";

import { getPingUrl } from "@/api/bytefight";
import { useEffect, useState } from "react";

const STABLE_INTERVAL_MS = 30000;
const RETRY_BASE_MS = 5000;
const RETRY_MAX_MS = 60000;
const PING_TIMEOUT_MS = 8000;
const JITTER_RATIO = 0.2;
const BASE_URL = process.env.NEXT_PUBLIC_WEBSERVER_URL ?? "";

export function ConnectionBanner() {
  const [isUp, setIsUp] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let pingTimeoutId: ReturnType<typeof setTimeout> | null = null;
    let abortController: AbortController | null = null;
    let failureCount = 0;
    let inFlight = false;
    let activeCheckId = 0;

    const clearTimers = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      if (pingTimeoutId) {
        clearTimeout(pingTimeoutId);
        pingTimeoutId = null;
      }
    };

    const getBackoffMs = () => {
      const exponent = Math.min(failureCount, 4);
      const base = RETRY_BASE_MS * 2 ** exponent;
      const capped = Math.min(base, RETRY_MAX_MS);
      const jitter = capped * JITTER_RATIO;
      return Math.round(capped - jitter / 2 + Math.random() * jitter);
    };

    function scheduleNext(delayMs: number) {
      if (cancelled) return;
      timeoutId = setTimeout(check, delayMs);
    }

    async function check(force = false) {
      if (cancelled) return;
      if (inFlight) {
        if (!force) return;
        abortController?.abort();
      }

      inFlight = true;
      const checkId = ++activeCheckId;
      clearTimers();

      if (
        !force &&
        typeof document !== "undefined" &&
        document.visibilityState !== "visible"
      ) {
        if (checkId === activeCheckId) {
          inFlight = false;
          scheduleNext(STABLE_INTERVAL_MS);
        }
        return;
      }

      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        if (!cancelled && checkId === activeCheckId) {
          setIsUp(false);
        }
        failureCount = Math.min(failureCount + 1, 6);
        if (checkId === activeCheckId) {
          inFlight = false;
          scheduleNext(getBackoffMs());
        }
        return;
      }

      abortController = new AbortController();
      pingTimeoutId = setTimeout(() => {
        abortController?.abort();
      }, PING_TIMEOUT_MS);

      let ok = false;
      try {
        const response = await fetch(`${BASE_URL}${getPingUrl()}`, {
          method: "GET",
          cache: "no-store",
          signal: abortController.signal,
        });
        ok = response.status === 200;
      } catch {
        ok = false;
      } finally {
        if (pingTimeoutId) {
          clearTimeout(pingTimeoutId);
          pingTimeoutId = null;
        }
        abortController = null;
        if (checkId === activeCheckId) {
          inFlight = false;
        }
      }

      if (!cancelled && checkId === activeCheckId) {
        setIsUp(ok);
      }

      if (checkId === activeCheckId) {
        if (ok) {
          failureCount = 0;
          scheduleNext(STABLE_INTERVAL_MS);
        } else {
          failureCount = Math.min(failureCount + 1, 6);
          scheduleNext(getBackoffMs());
        }
      }
    }

    const forceCheck = () => {
      if (!cancelled) {
        check(true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        forceCheck();
      }
    };

    check();

    window.addEventListener("online", forceCheck);
    window.addEventListener("focus", forceCheck);
    window.addEventListener("pageshow", forceCheck);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      clearTimers();
      abortController?.abort();
      window.removeEventListener("online", forceCheck);
      window.removeEventListener("focus", forceCheck);
      window.removeEventListener("pageshow", forceCheck);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  if (isUp) return null;

  return (
    <div className="bg-amber-200 text-amber-800 text-center py-2">
      Unable to connect to the ByteFight server. Your connection may be unstable
      or the server might be temporarily offline. Some features may not work as
      expected.
    </div>
  );
}
