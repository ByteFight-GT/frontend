"use client";

import { createClient } from "@/utils/client";
import { useEffect, useState } from "react";

export default function AuthCallbackPage() {
  const supabase = createClient();
  const [message, setMessage] = useState("Signing you in...");

  useEffect(() => {
    const handleAuthCallback = async () => {
      const hash = window.location.hash.substring(1);
      const params = new URLSearchParams(hash);

      const access_token = params.get("access_token");
      const refresh_token = params.get("refresh_token");

      if (!access_token || !refresh_token) {
        console.error("No tokens found in URL hash");
        setMessage("No tokens found in URL.");
        return;
      }

      history.replaceState(null, "", window.location.pathname + window.location.search);

      const { data, error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (error) {
        console.error("Error setting session", error);
        setMessage("Error signing you in.");
        return;
      }

      console.log("Logged in:", data.session);

      window.location.replace("/profile");
    };

    handleAuthCallback();
  }, [supabase]);

  return (
    <div>{message}</div>
  )
}