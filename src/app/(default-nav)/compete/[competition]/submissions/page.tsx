"use server";

import { SubmissionForm } from "./components/SubmissionForm";
import { SubmissionHistory } from "./components/SubmissionHistory";
import { getSession } from "@/api/get";

import "./page.css";

import { redirect } from "next/navigation";
import { getMyCompetitionTeam } from "@/api/bytefight";
import {
  SelfTeamDto,
  SelfTeamDtoType,
  SubmissionDtoValidity,
} from "@/api/model";
import { URLSearchFilter } from "@/components/URLSearchFilter";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";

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

  const session = await getSession();

  const team = await getMyCompetitionTeam(competition);
  if (!team) {
    redirect(`/compete/${competition}/join-team`);
  }

  return (
    <div>
      <div className="flex items-center gap-4 flex-wrap">
        <SubmissionForm session={session} team={team} />
        <URLSearchFilter
          className="w-64"
          placeholder="Search for a submission..."
          initialValue={q ?? ""}
        />
      </div>
      <br />
      <SubmissionHistory team={team} searchSubmissionName={q ?? ""} />
    </div>
  );
}
