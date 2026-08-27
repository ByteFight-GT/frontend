"use client"

import React from 'react'
import Link from "next/link"
import { ActionResult, signup } from "../actions"
import { Checkbox, SubmitButton, TurnstileWidget } from "@/components";
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { Input } from '@/components';

interface SignUpFrameProps {
  message: any
}
export default function SignUpFrame({ message }: SignUpFrameProps) {
  const router = useRouter();

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const [termsAgreed, setTermsAgreed] = React.useState(false); // client side val only

  const handleSignup = async (formData: FormData) => {
    setFieldErrors({});

    if (turnstileToken) formData.set("turnstileToken", turnstileToken);

    const result: ActionResult = await signup(formData);

    if (!result.success) {
      toast.error("Sign up failed", { description: result.error });

      if (result.fieldErrors) setFieldErrors(result.fieldErrors);

      const first = Object.keys(result.fieldErrors ?? {})[0];
      if (first) document.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();

      return;
    }

    toast.success("Welcome to ByteFight! Your account has been created successfully.");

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
            <Link className="hover:text-primary font-medium underline" href="/login">
              Login
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-card p-8 border shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <Input label="Username" id="name" name="name" aria-invalid={!!fieldErrors.name} required />
              {fieldErrors.name && (
                <p className="text-sm text-destructive">{fieldErrors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Input label="Email" id="email" name="email" aria-describedby="email-hint" aria-invalid={!!fieldErrors.email} required />
              <p id="email-hint" className="text-sm text-muted-foreground">
                If you have a school email address, please use it to register.
              </p>
              {fieldErrors.email && (
                <p className="text-sm text-destructive">{fieldErrors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Input label="Password" id="password" name="password" type="password" aria-invalid={!!fieldErrors.password} required minLength={6} />
               {fieldErrors.password && (
                 <p className="text-sm text-destructive">{fieldErrors.password}</p>
               )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Agree to the{" "}
                  <Link className="hover:text-primary font-medium underline" href="/terms">
                    Bytefight Terms of Service  
                  </Link>
                </p>
                <Checkbox checked={termsAgreed} onCheckedChange={(checked) => setTermsAgreed(!!checked)} required />
              </div>
                
              <p className="text-sm text-secondary-foreground">
                Please note that you must be at least 18 years old OR an enrolled Georgia Tech student to participate, due to institute restrictions.
              </p>
              <p className="text-sm text-muted-foreground">
                By signing up you attest to meeting this restriction and agree to the Terms of Service. 
              </p>
            </div>
          </div>

          <TurnstileWidget
            action="signup"
            className="min-h-[65px] w-full"
            onVerify={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken(null)}
            onError={() => setTurnstileToken(null)}
          />

          <SubmitButton
            formAction={handleSignup}
            pendingText="Signing up..."
            disabled={!turnstileToken || !termsAgreed}
          >
            Sign up
          </SubmitButton>

          {message && (
            <div className="flex flex-col gap-2 w-full max-w-md text-sm">
              <div className="text-foreground border-l-2 px-4">{message.error}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
