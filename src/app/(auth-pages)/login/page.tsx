import Link from "next/link";
import { login } from "../actions";
import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

interface Message {
  success?: string;
  error?: string;
}

interface LoginPageProps {
  searchParams: Message;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return redirect("/");
  }

  const successMessage = searchParams.success;
  const errorMessage = searchParams.error;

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
                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <SubmitButton pendingText="Signing In..." formAction={login}>
            Sign in
          </SubmitButton>
          {successMessage && <FormMessage message={{ success: successMessage }} />}
          {errorMessage && <FormMessage message={{ error: errorMessage }} />}
        </form>
      </div>
    </div>
  );
}