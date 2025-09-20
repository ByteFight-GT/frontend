"use client"

import React from 'react'
import Link from "next/link"
import { signup } from "../actions"
import { SubmitButton } from "@/components/submit-button";
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface SignUpFrameProps {
  message: any
}

export default function SignUpFrame({ message }: SignUpFrameProps) {
  const router = useRouter();
  const handleSignup = async (formData: FormData) => {
    try {
      const result = await signup(formData);

      if (!result.success) {
        // Show error toast
        toast(
          "Sign up failed " + result.error
        );
        return;
      }

      // Show success toast
      toast("Welcome to ByteFight! Your account has been created successfully.");

      // Redirect to home page
      router.push("/");
      return;

    } catch (error) {
      console.error("Signup error:", error);
      toast("Sign up failed" + error);
    }
  };


  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight">
            Welcome to ByteFight
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a new account
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link className="hover:text-primary font-medium underline" href="/login">
              Login
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-card p-8 rounded-lg border shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground"
              >
                Username
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground"
              >
                GT Email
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
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <SubmitButton formAction={handleSignup} pendingText="Signing up...">
            Sign up
          </SubmitButton>
          {message && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
            <div className="text-foreground border-l-2 px-4">{message.error}</div>
          </div>}
        </form>
      </div>
    </div>
  )
}
