"use client";

import { Button, Input, SubmitButton } from "@/components";
import { createClient } from "@/utils/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function VerifyEmailFrame({ email }: { email: string }) {
  const router = useRouter();
  const supabase = createClient();

  const handleVerify = async (formData: FormData) => {
    const token = formData.get("otp")?.toString();
    if (!token) {
      toast.error("Verification failed", {
        description: "Enter the verification code from your email.",
      });
      return;
    }

    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (error) {
      toast.error("Verification failed", { description: error.message });
      return;
    }

    toast.success("Email verified successfully!");
    router.push("/profile");
  };

  const resendOtp = async () => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
    });

    if (error) {
      toast.error("Couldn't resend code", { description: error.message });
      return;
    }

    toast.success("Verification code resent!");
  };

  return (
    <div className="m-auto p-4 max-w-md space-y-8">
      <div className="text-center">
        <h2 className="mt-6 text-3xl font-bold tracking-tight">
          Verify Your Email
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We emailed a code to <b>{email}</b>.
        </p>
      </div>

      <form className="mt-8 space-y-6 bg-card p-8 border shadow-sm">
        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="otp"
              className="block text-sm font-medium text-foreground"
            >
              Verification Code
            </label>
            <Input
              id="otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123456"
              required
              className="w-full"
            />
            <p className="text-sm text-muted-foreground">
              Enter the 6-digit code from your email ({email}). It may take a
              minute to arrive.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Button type="button" variant="secondary" className="w-full" onClick={resendOtp}>
            Resend email
          </Button>
          <SubmitButton formAction={handleVerify}>Verify</SubmitButton>
        </div>
      </form>
    </div>
  );
}
