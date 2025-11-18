"use client";

import { useState } from "react";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { createClient } from "@/utils/client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { EmailSentToSpamNoticeCard } from "../components";
import { GenericPage } from "@/components/generic-page";

export default function ForgotPassword() {
  const [step, setStep] = useState<"request" | "verify">("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ success?: string; error?: string }>({});

  const router = useRouter();
  const supabase = createClient();

  async function handleRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage({});
    const formData = new FormData(e.currentTarget);
    const emailValue = formData.get("email") as string;
    const { error } = await supabase.auth.resetPasswordForEmail(emailValue.trim());

    console.log(error);
    if (error) {
      setMessage({ error: error.message });
    } else {
      setEmail(emailValue);
      setMessage({ success: "Check your email for a 6-digit code." });
      setStep("verify");
    }
  }

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage({});
    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: "recovery",
      });
      if (verifyError) throw verifyError;

      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });
      if (updateError) throw updateError;

      toast.success("Password successfully updated. You have been logged into your account.");
      router.push("/profile");
    } catch (err: any) {
      if (err.code == "otp_expired") {
        setMessage({ error: err.message });
      } else {
        toast.error(err.message);
        setStep("request");
      }
    }
  }

  return (
    <GenericPage>
      <div className="w-96 max-w-full mx-auto">

        <h1 className="text-2xl font-bold">
          {step === "request" ? "Forgot Password" : "Enter Code"}
        </h1>
        <p className="text-sm text-secondary-foreground">
          {step === "request"? 
            "Enter your email and we'll send you a reset code."
          :email? 
            `We sent a 6-digit code to ${email}. Enter it below along with your new password.`
          :/*else */
            "Check your email for the code and enter it below."
          }
        </p>

        <br />
        <hr />
        <br />

        {step === "request" && (
          <form onSubmit={handleRequest}>
            <Input
            required
            label="Email"
            name="email"
            placeholder="you@example.com"
            type="email" />

            <br />

            <SubmitButton>Send Reset Code</SubmitButton>

            {message.error && (
              <div className="text-sm border-l-2 border-red-400 px-3 text-red-500">
                {message.error}
              </div>
            )}
            {message.success && (
              <div className="text-sm border-l-2 border-green-400 px-3 text-green-600">
                {message.success}
              </div>
            )}
          </form>
        )}

        {step === "verify" && (
          <form onSubmit={handleVerify}>
            
            <Input
            required
            label="Code"
            name="code"
            placeholder="6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)} />

            <br />

            <Input
            required
            label="New Password"
            name="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)} />

            <br />
            <hr />
            <br />

            <SubmitButton>Update Password</SubmitButton>

            {message.error && (
              <div className="text-sm border-l-2 border-red-400 px-3 text-red-500">
                {message.error}
              </div>
            )}
            {message.success && (
              <div className="text-sm border-l-2 border-green-400 px-3 text-green-600">
                {message.success}
              </div>
            )}
          </form>
        )}

        <p className="text-sm text-secondary-foreground mt-2">
          Suddenly remember your password?&nbsp;
          <Link className="text-primary underline" href="/login">
            Log in
          </Link>
        </p>

        <br />

        <EmailSentToSpamNoticeCard />
      </div>
    </GenericPage>
  );
}