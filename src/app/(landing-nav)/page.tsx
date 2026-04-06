import LandingPage from '@/app/(landing-nav)/landing-page';
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { createClient } from "@/utils/server";

export default async function Home() {
  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (token) {
      return redirect("/compete/cs3600_sp2026");
    }
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return redirect("/compete/cs3600_sp2026");
    }
  }
  return <LandingPage />;
}