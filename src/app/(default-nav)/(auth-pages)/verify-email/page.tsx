import { redirect } from "next/navigation";
import VerifyEmailFrame from "./components";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  if (!email) {
    redirect("/login");
  }

  return <VerifyEmailFrame email={email} />;
}
