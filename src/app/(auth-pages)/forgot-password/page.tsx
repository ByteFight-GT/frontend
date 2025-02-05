
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { forgotPasswordAction } from "../actions";

export default async function ForgotPassword({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {

  const message = await searchParams;

  return (
    <>
      <form className="flex-1 flex flex-col w-full gap-2 text-foreground [&>input]:mb-6 min-w-64 max-w-64 mx-auto p-4">
        <div>
          <h1 className="text-2xl font-medium">Reset Password</h1>
          <p className="text-sm text-secondary-foreground">
            Already have an account?{" "}
            <Link className="text-primary underline" href="/login">
              Login
            </Link>
          </p>
        </div>
        <div className="flex flex-col gap-2 [&>input]:mb-3 mt-8">
          <Label htmlFor="email">Email</Label>
          <Input name="email" placeholder="you@example.com" required />
          <SubmitButton formAction={forgotPasswordAction}>
            Reset Password
          </SubmitButton>
          {message.error && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
            <div className="text-foreground border-l-2 px-4">{message.error}</div>
          </div>}
          {message.success && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
            <div className="text-foreground border-l-2 px-4">{message.success}</div>
          </div>}
        </div>
      </form>
    </>
  );
}
