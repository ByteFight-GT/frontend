import { resetPasswordAction } from "@/app/(auth-pages)/actions";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";

export default async function ResetPassword({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {

  const message = await searchParams;

  const supabase = await createClient();

  if (message.code) {
    await supabase.auth.exchangeCodeForSession(message.code);
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return redirect('/login');
  }

  return (
    <div className="flex items-center justify-center p-4">
      <form className="flex flex-col w-full max-w-md p-4 gap-2 [&>input]:mb-4">
        <h1 className="text-2xl font-medium">Reset password</h1>
        <p className="text-sm text-foreground/60">
          Please enter your new password below.
        </p>
        <Label htmlFor="password">New password</Label>
        <Input
          type="password"
          name="password"
          placeholder="New password"
          required
        />
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          required
        />
        <SubmitButton formAction={resetPasswordAction}>
          Reset password
        </SubmitButton>
        {message.error && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
          <div className="text-foreground border-l-2 px-4">{message.error}</div>
        </div>}
        {message.success && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
          <div className="text-foreground border-l-2 px-4">{message.success}</div>
        </div>}
        {message.code && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
          <div className="text-foreground border-l-2 px-4">{message.code}</div>
        </div>}
      </form>
    </div>
  );
}
