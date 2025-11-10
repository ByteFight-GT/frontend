"use client"

import React, { useState } from 'react'
import Link from "next/link";
import { login } from "../actions";
import { SubmitButton } from "@/components/submit-button";
import { toast } from "sonner"
import { useRouter } from "next/navigation";
import VerifyOtpFrame, { EmailSentToSpamNoticeCard } from '../components';

export default function LoginFrame() {
  const router = useRouter();

  const [isVerifyOtp, setIsVerifyOtp] = useState<Boolean>(false);
  const [verifyOtpEmail, setVerifyOtpEmail] = useState<string | null>();

  const handleLogin = async (formData: FormData) => {
    const result = await login(formData);

    if (!result.success) {
      // Show error toast

      if(result.error_code === "email_not_confirmed") {
        setVerifyOtpEmail(formData.get("email") as string);
        setIsVerifyOtp(true);
      } else {
        toast.error("Login Failed ", { description: result.error?.message });
      }

      return;
    }

    // Show success toast
    toast.success("Login Successful!");

    // Redirect to profile page
    router.push("/profile");
    return;
  };

  if(isVerifyOtp && verifyOtpEmail) {
    return <VerifyOtpFrame email={verifyOtpEmail} />
  }

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight">
            Welcome Back to ByteFight
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to your account
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link className="hover:text-primary font-medium underline" href="/signup">
              Sign up
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-card p-8 rounded-lg border shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <div className="flex flex-row gap-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <Link
                  className="text-xs text-foreground underline"
                  href="/forgot-password"
                >
                  Forgot Password?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <SubmitButton pendingText="Signing In..." formAction={handleLogin}>
            Sign in
          </SubmitButton>
        </form>
        <EmailSentToSpamNoticeCard />
      </div>
    </div>
  )
}
