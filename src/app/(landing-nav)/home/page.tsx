import LandingPage from '@/app/(landing-nav)/landing-page';
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { createClient } from "@/utils/server";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";

/** 
 * should be the same as page.tsx. we keep /home around since
 * sometimes "/" automatically redirects to the compete pages
 * for frequent visitors. <- shold we change this? idk
 */
export default async function Home() {
  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (token) {
      return redirect(DEFAULT_COMPETE_PATH);
    }
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return redirect(DEFAULT_COMPETE_PATH);
    }
  }
  return <LandingPage />;
}