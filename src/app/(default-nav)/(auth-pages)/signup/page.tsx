

import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";
import SignUpFrame from "./components";

export default async function signUpPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {

  const supabase = await createClient();

  const message = await searchParams;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return redirect("/login");
  }

  return (
   <SignUpFrame message={message}/>
  )
}