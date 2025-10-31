"use client";

import { ping } from "@/api/bytefight";
import { useEffect, useState } from "react";

export function ConnectionBanner() {
  const [isUp, setIsUp] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      let ok = false;
      try {
        await ping();
        ok = true;
      } catch {
        ok = false;
      }

      if (!cancelled) {
        setIsUp(ok);
      }

      const nextInterval = ok ? 30000 : 5000;
      setTimeout(check, nextInterval);
    };

    check();

    return () => {
      cancelled = true;
    };
  }, []);

  if (isUp) return null;

  return (
    <div className="bg-amber-200 text-amber-800 text-center py-2">
        Unable to connect to the ByteFight server. Your connection may be unstable or the server might be temporarily offline. Some features may not work as expected.
    </div>
  );
}