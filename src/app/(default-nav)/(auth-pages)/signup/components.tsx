"use client";

import React from "react";
import Link from "next/link";
import { signup } from "../actions";
import { SubmitButton } from "@/components/submit-button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { EmailSentToSpamNoticeCard } from "../components";

interface SignUpFrameProps {
  message: any;
}

export default function SignUpFrame({ message }: SignUpFrameProps) {
  const router = useRouter();

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );
  const hearAboutOptions = [
    "Friend",
    "Reddit Post",
    "LinkedIn Post",
    "COC Marketing Email/Handshake Event",
    "Georgia Tech Discord Post",
    "Flyers",
    "CS 1100: Freshman Leap Seminar",
    "CS 1332: Data Structure & Algorithms",
    "CS 3600: Intro to AI",
    "CS 3510: Design and Analysis of Algorithms",
    "CS 2050: Intro to Discrete Math CS",
    "AI@GT",
    "Instagram",
    "Other",
  ];

  const handleSignup = async (formData: FormData) => {
    setFieldErrors({});

    const result: any = await signup(formData);

    if (!result.success) {
      toast.error("Sign up failed", { description: result.error });

      if (result.fieldErrors) setFieldErrors(result.fieldErrors);

      const first = Object.keys(result.fieldErrors ?? {})[0];
      if (first)
        document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

      return;
    }

    toast.success(
      "Welcome to ByteFight! Your account has been created successfully.",
    );

    router.push("/login");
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
            <Link
              className="hover:text-primary font-medium underline"
              href="/login"
            >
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
                aria-invalid={!!fieldErrors.name}
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {fieldErrors.name && (
                <p className="text-sm text-red-600">{fieldErrors.name}</p>
              )}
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
                aria-invalid={!!fieldErrors.email}
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {fieldErrors.email && (
                <p className="text-sm text-red-600">{fieldErrors.email}</p>
              )}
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
                aria-invalid={!!fieldErrors.password}
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {fieldErrors.password && (
                <p className="text-sm text-red-600">{fieldErrors.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="heardAboutByteFight"
                className="block text-sm font-medium text-foreground"
              >
                Where did you hear about ByteFight
              </label>
              <select
                id="heardAboutByteFight"
                name="heardAboutByteFight"
                required
                defaultValue=""
                aria-invalid={!!fieldErrors.heardAboutByteFight}
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="" disabled>
                  Select an option
                </option>
                {hearAboutOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {fieldErrors.heardAboutByteFight && (
                <p className="text-sm text-red-600">
                  {fieldErrors.heardAboutByteFight}
                </p>
              )}
            </div>
          </div>

          <SubmitButton formAction={handleSignup} pendingText="Signing up...">
            Sign up
          </SubmitButton>

          {message && (
            <div className="flex flex-col gap-2 w-full max-w-md text-sm">
              <div className="text-foreground border-l-2 px-4">
                {message.error}
              </div>
            </div>
          )}
        </form>
        <EmailSentToSpamNoticeCard />
      </div>
    </div>
  );
}
