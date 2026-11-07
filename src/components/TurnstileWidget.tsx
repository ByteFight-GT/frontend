"use client";

import React from "react";

type TurnstileTheme = "auto" | "light" | "dark";
type TurnstileSize = "normal" | "compact" | "invisible";

export interface TurnstileWidgetProps {
  siteKey?: string;
  action?: string;
  cData?: string;
  theme?: TurnstileTheme;
  size?: TurnstileSize;
  className?: string;
  onVerify?: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
}

export interface TurnstileWidgetHandle {
  /**
   * Discards the current token and re-runs the challenge so a fresh,
   * single-use token is minted. Call after every submit attempt — a token
   * already sent to Cloudflare's siteverify cannot be reused.
   */
  reset: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: Record<string, unknown>,
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileScriptPromise: Promise<void> | null = null;

const loadTurnstileScript = () => {
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise((resolve, reject) => {
    if (document.getElementById(TURNSTILE_SCRIPT_ID)) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Turnstile"));
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
};

export const TurnstileWidget = React.forwardRef<
  TurnstileWidgetHandle,
  TurnstileWidgetProps
>(function TurnstileWidget(
  {
    siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    action,
    cData,
    theme = "auto",
    size = "normal",
    className,
    onVerify,
    onExpire,
    onError,
  },
  ref,
) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const widgetIdRef = React.useRef<string | null>(null);
  const onVerifyRef = React.useRef<typeof onVerify>(onVerify);
  const onExpireRef = React.useRef<typeof onExpire>(onExpire);
  const onErrorRef = React.useRef<typeof onError>(onError);
  const [isReady, setIsReady] = React.useState(false);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  React.useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  React.useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  React.useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  React.useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
        }
      },
    }),
    [],
  );

  React.useEffect(() => {
    let isMounted = true;

    loadTurnstileScript()
      .then(() => {
        if (!isMounted) return;
        setIsReady(true);
      })
      .catch(() => {
        if (!isMounted) return;
        setLoadError("Turnstile failed to load");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  React.useEffect(() => {
    if (!isReady) return;
    if (!siteKey) {
      setLoadError("Missing Turnstile site key");
      return;
    }
    if (!containerRef.current || !window.turnstile) return;

    if (widgetIdRef.current) {
      window.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    }

    const widgetId = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action,
      cData,
      theme,
      size,
      callback: (token: string) => onVerifyRef.current?.(token),
      "expired-callback": () => onExpireRef.current?.(),
      "error-callback": () => onErrorRef.current?.(),
    });

    widgetIdRef.current = widgetId;

    return () => {
      if (widgetIdRef.current) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [action, cData, isReady, siteKey, size, theme]);

  if (loadError) {
    return (
      <div className={className}>
        <p className="text-sm text-destructive">{loadError}</p>
      </div>
    );
  }

  return <div ref={containerRef} className={className} />;
});
