"use server";

import { SubmissionForm } from "./components/SubmissionForm";
import { SubmissionHistory } from "./components/SubmissionHistory";
import { SubmissionStorageUsage } from "./components/SubmissionStorageUsage";
import { getSession } from "@/api/get";
import { CodeOfConductContent } from "@/app/(default-nav)/code_of_conduct/CodeOfConductContent";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
    <Tabs defaultValue="submissions" className="w-full">
      <TabsList className="mb-6 rounded-[var(--radius2)] border border-border overflow-hidden">
        <TabsTrigger value="submissions" className="rounded-[var(--radius2)] px-4">
          Submissions
        </TabsTrigger>
        <TabsTrigger
          value="code-of-conduct"
          className="rounded-[var(--radius2)] px-4"
        >
          Code of Conduct
        </TabsTrigger>
      </TabsList>

      <TabsContent value="submissions">
        <div>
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
      </TabsContent>

      <TabsContent value="code-of-conduct">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold">Code of Conduct</h2>
          <CodeOfConductContent />
        </div>
      </TabsContent>
    </Tabs>
  );
}
