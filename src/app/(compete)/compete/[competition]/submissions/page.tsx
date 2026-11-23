"use server";

import { SubmissionForm } from "./components/SubmissionForm";
import { SubmissionHistory } from "./components/SubmissionHistory";
import { SubmissionStorageUsage } from "./components/SubmissionStorageUsage";
import { getSession } from "@/api/get";
import Link from "next/link";

import "./page.css";

import { redirect } from "next/navigation";
import { getMyCompetitionTeam, getTeamSubmissionStatus } from "@/api/bytefight";
import { URLSearchFilter } from "@/components/URLSearchFilter";
import { cookies } from "next/headers";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { createClient } from "@/utils/server";

interface SubmissionPageProps {
  params: Promise<{ competition: string }>;
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SubmissionPage({
  params,
  searchParams,
}: SubmissionPageProps) {
  const { competition } = await params;
  const { q } = await searchParams;

  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (!token) {
      return redirect("/login");
    }
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return redirect("/login");
    }
  }

  const session = await getSession();

  const team = await getMyCompetitionTeam(competition);
  if (!team) {
    redirect(`/compete/${competition}/join-team`);
  }

  const submissionStatus = await getTeamSubmissionStatus(team.uuid);

  return (
    <div>
      <h1 className="compete-subpage-header">Submissions</h1>

      <p className="mb-6 text-sm text-muted-foreground">
        By submitting a bot and participating in the competition, you agree to
        abide by our{" "}
        <Link href={`/compete/${competition}/code-of-conduct`} className="underline">
          Code of Conduct
        </Link>
        .
      </p>
      <div className="flex items-center gap-4 flex-wrap">
        <SubmissionForm session={session} team={team} />
        <URLSearchFilter
          className="w-64"
          placeholder="Search for a submission..."
          initialValue={q ?? ""}
        />
        <SubmissionStorageUsage
          teamUuid={team.uuid}
          initialStatus={submissionStatus}
        />
      </div>
      <br />
      <SubmissionHistory team={team} searchSubmissionName={q ?? ""} />
    </div>
  );
}
