"use server";

import { SubmissionForm } from "./components/SubmissionForm";
import { SubmissionHistory } from "./components/SubmissionHistory";
import { SubmissionStorageUsage } from "./components/SubmissionStorageUsage";
import { getSession } from "@/api/get";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components";

import "./page.css";

import { redirect } from "next/navigation";
import { getAllSubmissionsByTeam, getMyCompetitionTeam, getTeamSubmissionStatus } from "@/api/bytefight";
import { URLSearchFilter } from "@/components/URLSearchFilter";
import { cookies } from "next/headers";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { createClient } from "@/utils/server";


// show the "do the survey" reminder for these (TEMP)
const TEMP_SHOW_SURVEY_ALERT_SLUGS = [
  "cs6601_fa2026",
  "gomoku_internal"
]

const SURVEY_URL = "https://gatech.co1.qualtrics.com/jfe/form/SV_eqZ4yGDRoBTzUvc";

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

  // don't crash the page if these fail; the client components fall back to
  // fetching themselves and show their own error state if that fails too
  const [submissionStatus, submissions] = await Promise.all([
    getTeamSubmissionStatus(team.uuid).catch((error) => {
      console.error("[submissions-page] failed to fetch submission status", error);
      return undefined;
    }),
    getAllSubmissionsByTeam(team.uuid).catch((error) => {
      console.error("[submissions-page] failed to fetch submissions", error);
      return undefined;
    }),
  ]);

  return (
    <div>
      <h1 className="compete-subpage-header">Submissions</h1>

      {TEMP_SHOW_SURVEY_ALERT_SLUGS.includes(competition) && (
        <Alert variant="complementary" className="mb-6">
          <AlertTitle>Survey Reminder</AlertTitle>
          <AlertDescription>
            Before submitting, please make sure to complete
            the{" "}
            <Link
            className="underline"
            href={SURVEY_URL}
            target="_blank"
            rel="noopener noreferrer">
              pre-survey
            </Link> ({SURVEY_URL}),
            unless you have elected to do the post-writeup option for credit.
          </AlertDescription>
        </Alert>
      )}

      <p className="mb-6 text-sm text-muted-foreground">
        By submitting a bot and participating in the competition, you agree to
        abide by our{" "}
        <Link href={`/compete/${competition}/code-of-conduct`} className="underline">
          Code of Conduct
        </Link>
        .
      </p>
      <div className="flex items-center gap-4 flex-wrap">
        <SubmissionForm
          session={session}
          team={team}
          initialSubmissions={submissions}
          surveyUrl={
            TEMP_SHOW_SURVEY_ALERT_SLUGS.includes(competition) ? SURVEY_URL : undefined
          }
        />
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
      <SubmissionHistory
        team={team}
        initialSubmissions={submissions}
        searchSubmissionName={q ?? ""}
      />
    </div>
  );
}
