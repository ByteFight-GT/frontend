"use client"

import React from 'react'
import { useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import { Checkbox, SubmitButton, TurnstileWidget, type TurnstileWidgetHandle } from "@/components";
import { Input } from '@/components';
import { login, signup } from "../actions"


interface SignUpFrameProps {
  messages: { [key: string]: string | undefined }; // from searchparams
}
export default function SignUpFrame({ messages: message }: SignUpFrameProps) {
  const router = useRouter();

  // mapping from { field_name -> error message }
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  
  // main form fields
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;
  
  // checkbox agreements
  const [termsAgreed, setTermsAgreed] = React.useState(false); // client side val only
  const [ageRestrictionAck, setAgeRestrictionAck] = React.useState(false);
  
  // for the captcha
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const turnstileRef = React.useRef<TurnstileWidgetHandle | null>(null);

  // Turnstile tokens are single-use: once sent to siteverify they cannot be
  // replayed. After any submit attempt, discard the spent token and mint a
  // fresh one so a retry doesn't fail with timeout-or-duplicate.
  const refreshTurnstile = () => {
    setTurnstileToken(null);
    turnstileRef.current?.reset();
  };

  const submitDisabled = 
    !name ||
    !email ||
    !passwordsMatch ||
    !turnstileToken ||
    !termsAgreed ||
    !ageRestrictionAck;
  

  const handleSubmit = async (formData: FormData) => {
    setFieldErrors({});

    if (turnstileToken) formData.set("turnstileToken", turnstileToken);

    const result = await signup(formData);

    if (!result.success) {
      toast.error("Sign up failed", { description: result.error });

      if (result.fieldErrors) setFieldErrors(result.fieldErrors);

      const first = Object.keys(result.fieldErrors ?? {})[0];
      if (first) document.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();

      // The token we just sent is now spent; mint a fresh one for the retry.
      refreshTurnstile();
      return;
    }

    // success: auto log them in for convenience
    const loginResult = await login(formData); // ignores everything but email/pswd
    if (!loginResult.success) {
      if (loginResult.error_code === "email_not_confirmed") {
        toast.success("Account creation succeeded! Please verify your email.");
        router.push(`/verify-email?email=${encodeURIComponent(email)}`);
      } else {
        console.warn("Signup succeeded, but auto-login failed: ", loginResult.error_code, loginResult.error_message);
        router.push("/login");
      }
      return;
    }

    toast.success("Welcome to ByteFight! Your account has been created successfully.");
    router.push("/profile");
  };


  return (
    <div className="m-auto p-4 max-w-md">
      <div className="text-center">
        <h2 className="mt-6 text-3xl font-bold tracking-tight">
          Welcome to ByteFight!
        </h2>
        <p className="mt-2 text-sm text-secondary-foreground">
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
            <Input
              label="Username"
              id="name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={!!fieldErrors.name}
              required
            />
            {fieldErrors.name && (
              <p className="text-sm text-destructive">{fieldErrors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Input
              label="Email"
              id="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="email-hint"
              aria-invalid={!!fieldErrors.email}
              required
            />
            {fieldErrors.email && (
              <p className="text-sm text-destructive">{fieldErrors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Input label="Password" id="password" name="password" type="password"             value={password}
            aria-invalid={!!fieldErrors.password} required minLength={6} onChange={(event) => setPassword(event.target.value)} />
              {fieldErrors.password && (
                <p className="text-sm text-destructive">{fieldErrors.password}</p>
              )}
          </div>

          <div className="space-y-2">
            <Input
              label="Confirm password"
              id="confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              aria-invalid={confirmPassword.length > 0 && password !== confirmPassword}
              required
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
            {password.length > 0 && confirmPassword.length > 0 && (
              password === confirmPassword ? (
                <p className="text-sm text-success">Passwords match!</p>
              ) : (
                <p className="text-sm text-destructive">Passwords do not match.</p>
              )
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            Please read the <Link className="hover:text-primary font-medium underline" href="/tos">
              ByteFight Terms of Service
            </Link>.
          </p>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label htmlFor="terms" className="text-sm text-muted-foreground pr-4 flex-grow">
                I agree to the Terms of Service above.
              </label>
              <Checkbox id="terms" checked={termsAgreed} onCheckedChange={(checked) => setTermsAgreed(!!checked)} required />
            </div>
              
            <div className="flex justify-between items-center">
              <label htmlFor="age-restriction" className="text-sm text-secondary-foreground pr-4 flex-grow">
                I acknowledge that I must be at least 18 years old OR enrolled at Georgia Tech to participate, due to institute requirements.
              </label>
              <Checkbox
                id="age-restriction"
                checked={ageRestrictionAck}
                onCheckedChange={(checked) => setAgeRestrictionAck(!!checked)}
                required
              />
            </div>
          </div>
        </div>

        <TurnstileWidget
          ref={turnstileRef}
          action="signup"
          onVerify={(token) => setTurnstileToken(token)}
          onExpire={() => setTurnstileToken(null)}
          onError={() => setTurnstileToken(null)}
        />

        <SubmitButton formAction={handleSubmit} disabled={submitDisabled}>
          Sign up
        </SubmitButton>

        {message && (
          <div className="flex flex-col gap-2 w-full max-w-md text-sm">
            <div className="text-foreground border-l-2 px-4">{message.error}</div>
          </div>
        )}
      </form>
    </div>
  )
}
