'use server'
const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/server'
import { encodedRedirect } from '@/utils/utils';
import { isNameExist } from '@/api/get';
import { cookies } from 'next/headers';
import { postCreatePlayer } from '@/api/post';
import apiFetch from '../../../api/apiFetch';
import { ProblemDetail } from '@/app/types/problem-detail';
import { ApiError } from '@/app/types/api-error';
import { supabase } from '@/utils/supabase';

export type ActionResult =
  | { success: true; data: any }
  | { success: false; error?: string; fieldErrors?: Record<string, string> };

export async function login(formData: FormData) {
  const supabase = await createClient();

  const dat = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const { data, error } = await supabase.auth.signInWithPassword(dat);
  const token = data.session?.access_token;

  if (error) {
    return {
      success: false,
      error: error.message
    };
  }

  revalidatePath('/', 'layout');

  return {
    success: true,
    token
  };
}

export async function signup(formData: FormData): Promise<ActionResult> {
  try {
    const name = formData.get('name')?.toString();
    const email = formData.get('email')?.toString();
    const password = formData.get('password')?.toString();

    if (!email || !password || !name) {
      return {
        success: false,
        error: "All fields are required!"
      };
    }

    if (!email.includes('@gatech.edu')) {
      return {
        success: false,
        error: "Only Georgia Tech emails are allowed"
      };
    }

    const user = await apiFetch(`/api/v1/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    return {
      success: true,
      data: user
    };
  } catch (e) {
    if (e instanceof ApiError) {
      return {
        success: false,
        error: e.problem?.detail,
        fieldErrors: e.problem?.errors
      };
    } else {
      console.error(e);
      return {
        success: false,
        error: "Network error"
      };
    }
  }
}


export async function signout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  revalidatePath('/', 'layout');
  redirect('/');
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
      redirectTo: `${baseUrl}/auth/callback?redirect_to=reset-password`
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
      encodedRedirect(
        "error",
        "/reset-password",
        "Passwords do not match",
      );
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
