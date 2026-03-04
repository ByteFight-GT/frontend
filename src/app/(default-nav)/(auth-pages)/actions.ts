"use server";
const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/utils/server";
import { encodedRedirect } from "@/utils/utils";
import { isNameExist } from "@/api/get";
import { cookies } from "next/headers";
import apiFetch from "../../../api/apiFetch";
import { ProblemDetail } from "@/app/types/problem-detail";
import { ApiError } from "@/app/types/api-error";
import { supabase } from "@/utils/supabase";
import {
  GOAUTH_ANON_KEY,
  GOAUTH_BASE_URL,
  GOAUTH_JWT_COOKIE,
  isGoAuth,
} from "@/utils/authProvider";

export type ActionResult =
  | { success: true; data: any }
  | { success: false; error?: string; fieldErrors?: Record<string, string> };

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (isGoAuth) {
    if (!GOAUTH_BASE_URL) {
      return {
        success: false,
        error_message: "GoAuth base URL is not configured",
        error_code: "goauth_config_missing",
      };
    }

    if (!GOAUTH_ANON_KEY) {
      return {
        success: false,
        error_message: "GoAuth anon key is not configured",
        error_code: "goauth_config_missing",
      };
    }

    const res = await fetch(`${GOAUTH_BASE_URL}/token?grant_type=password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: GOAUTH_ANON_KEY,
      },
      body: JSON.stringify({ email, password }),
    });

    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        success: false,
        error_message:
          payload?.error_description || payload?.message || "Login failed",
        error_code: payload?.error || "goauth_login_failed",
      };
    }

    const token = payload?.access_token as string | undefined;
    if (!token) {
      return {
        success: false,
        error_message: "Missing access token from GoAuth",
        error_code: "goauth_missing_token",
      };
    }

    const cookieStore = await cookies();
    cookieStore.set(GOAUTH_JWT_COOKIE, token, {
      httpOnly: false,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
    });

    revalidatePath("/", "layout");

    return {
      success: true,
      token,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  const token = data.session?.access_token;

  if (error) {
    return {
      success: false,
      error_message: error.message,
      error_code: error.code,
    };
  }

  revalidatePath("/", "layout");

  return {
    success: true,
    token,
  };
}
export async function signup(formData: FormData): Promise<ActionResult> {
  try {
    const name = formData.get("name")?.toString();
    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();
    const heardAboutByteFight = formData.get("heardAboutByteFight")?.toString();

    // 1. Validations
    if (!email || !password || !name || !heardAboutByteFight) {
      return { success: false, error: "All fields are required!" };
    }

    if (!email.includes("@")) {
      return { success: false, error: "Must be a valid email" };
    } else if (!email.includes(".edu")) {
      return { success: false, error: "Only school emails are allowed" };
    }

    // 2. Main Signup Request (Spring Boot Webserver)
    const user = await apiFetch(`/api/v1/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    // 4. Conditional Supabase Logic
    // Only call resend if NOT using GoAuth (Standard Supabase mode)
    if (!isGoAuth) {
      const { createClient } = await import("@/utils/server");
      const supabaseServer = await createClient();

      await supabaseServer.auth.resend({
        type: "signup",
        email: email,
      });
    }
    // 3. Send survey data as a separate call
    await apiFetch(`/api/v1/auth/signup/sendSurveyData`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, heardAboutByteFight }),
    });

    return {
      success: true,
      data: user,
    };
  } catch (e) {
    if (e instanceof ApiError) {
      return {
        success: false,
        error: e.problem?.detail,
        fieldErrors: e.problem?.errors,
      };
    } else {
      console.error("Signup failed:", e);
      return {
        success: false,
        error: "Network error - is your webserver running at :8080?",
      };
    }
  }
}

export async function signout() {
  if (isGoAuth) {
    const cookieStore = await cookies();
    cookieStore.delete(GOAUTH_JWT_COOKIE);
  } else {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  revalidatePath("/", "layout");
  redirect("/login");
}

export const forgotPasswordAction = async (formData: FormData) => {
  const email = formData.get("email")?.toString();
  const supabase = await createClient();
  // const header = await headers();
  // const origin = header.get("origin");
  const callbackUrl = formData.get("callbackUrl")?.toString();

  if (!email) {
    return encodedRedirect("error", "/forgot-password", "Email is required");
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bytefight.org";

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${baseUrl}/auth/callback?redirect_to=reset-password`,
  });

  if (error) {
    console.error(error.message);
    return encodedRedirect(
      "error",
      "/forgot-password",
      "Could not reset password",
    );
  }

  if (callbackUrl) {
    return redirect(callbackUrl);
  }

  return encodedRedirect(
    "success",
    "/forgot-password",
    "Check your email for a link to reset your password.",
  );
};

export const resetPasswordAction = async (formData: FormData) => {
  const supabase = await createClient();

  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || !confirmPassword) {
    encodedRedirect(
      "error",
      "/reset-password",
      "Password and confirm password are required",
    );
  }

  if (password !== confirmPassword) {
    encodedRedirect("error", "/reset-password", "Passwords do not match");
  }

  const { error } = await supabase.auth.updateUser({
    password: password,
  });

  if (error) {
    encodedRedirect(
      "error",
      "/reset-password",
      `Password update failed: ${error.message}`,
    );
  }

  encodedRedirect("success", "/reset-password", "Password updated");
};
