import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bytefight.org";

export async function GET(request: Request) {
  // The `/auth/callback` route is required for the server-side auth flow implemented
  // by the SSR package. It exchanges an auth code for the user's session.
  // https://supabase.com/docs/guides/auth/server-side/nextjs
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const redirectTo = requestUrl.searchParams.get("redirect_to")?.toString();
  
  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  if (redirectTo) {
    return redirect(`${baseUrl}/${redirectTo}`);
  }

  // URL to redirect to after sign up process completes
  return redirect(`${baseUrl}/profile`);
}
