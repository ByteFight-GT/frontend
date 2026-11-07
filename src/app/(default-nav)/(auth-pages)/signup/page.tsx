import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/utils/server";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import SignUpPage from "./SignUpPage";


export default async function signUpPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const message = await searchParams;

  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (token) {
      return redirect("/login");
    }
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return redirect("/login");
    }
  }

  return <SignUpPage messages={message} />;
}
