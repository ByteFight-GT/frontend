import { resetPasswordAction } from "@/app/(default-nav)/(auth-pages)/actions";
import { GenericPage } from "@/components/generic-page";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";

export default async function ResetPassword({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {

  const message = await searchParams;

  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return redirect('/login');
  }

  return (
    <GenericPage>
      <form className="w-96 max-w-full mx-auto">

        <h1 className="text-2xl font-bold">Reset Password</h1>
        <p className="text-sm text-secondary-foreground">
          Please enter a new password below.
        </p>

        <br />
        <hr />
        <br />

        <Input
        required
        label="New Password"
        type="password"
        name="password"
        placeholder="New password" />
        
        <br />

        <Input
        required
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        placeholder="Confirm password" />

        <br />
        <hr />
        <br />

        <SubmitButton formAction={resetPasswordAction}>
          Reset password
        </SubmitButton>

        <br />
        
        {message.error && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
          <div className="text-foreground border-l-2 px-4">{message.error}</div>
        </div>}
        {message.success && <div className="flex flex-col gap-2 w-full max-w-md text-sm">
          <div className="text-foreground border-l-2 px-4">{message.success}</div>
        </div>}
      </form>
    </GenericPage>
  );
}
