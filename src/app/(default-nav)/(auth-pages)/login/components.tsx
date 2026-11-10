"use client"

import React from 'react'
import Link from "next/link";
import { login } from "../actions";
import { toast } from "sonner"
import { useRouter } from "next/navigation";
import { Button, Input } from '@/components';

export default function LoginFrame() {
  const router = useRouter();

  const handleLogin = async (formData: FormData) => {
    const result = await login(formData);

    if (!result.success) {
      // Show error toast

      if(result.error_code === "email_not_confirmed") {
        const email = formData.get("email")?.toString();
        if (email) {
          router.push(`/verify-email?email=${encodeURIComponent(email)}`);
        }
      } else {
        toast.error("Login Failed ", { description: result.error_message });
      }

      return;
    }

    // Show success toast
    toast.success("Login Successful!");

    // Redirect to profile page
    router.push("/profile");
    return;
  };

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
            New here?{" "}
            <Link className="hover:text-primary font-medium underline" href="/signup">
              Sign up
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-card p-8 border shadow-sm">
          <div className="space-y-4">
            <Input label="Email" id="email" name="email" type="email" required />
            <div className="space-y-2">
              <Input label="Password" id="password" name="password" type="password" required />
              <div className="flex justify-end">
                <Link className="text-xs text-muted-foreground underline" href="/forgot-password">
                  Forgot password?
                </Link>
              </div>
            </div>
          </div>
          <Button className="w-full" formAction={handleLogin}>Sign in</Button>
        </form>
      </div>
    </div>
  )
}
