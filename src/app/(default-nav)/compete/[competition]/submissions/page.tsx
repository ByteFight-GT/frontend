'use server';

import { SubmissionForm } from "./components/SubmissionForm";
import { SubmissionHistory } from "./components/SubmissionHistory";
import { getSession } from "@/api/get";

import './page.css';

import { redirect } from "next/navigation";
import { getMyCompetitionTeam } from "@/api/bytefight";
import { SelfTeamDto, SelfTeamDtoType, SubmissionDTOValidity } from "@/api/model";
import { URLSearchFilter } from "@/components/URLSearchFilter";

interface SubmissionPageProps {
  params: Promise<{ competition: string }>;
  searchParams : {
    q?: string;
  }
}

export default async function SubmissionPage({params, searchParams}: SubmissionPageProps) {
  const { competition } = await params;
  const { q } = searchParams;

  const session = await getSession();
  
  const team = {
    uuid: "team-123",
    name: "Test Team",
    quote: "We are the best",
    displayMembers: true,
    glicko: 1500,
    matchesPlayed: 10,
    numberWins: 7,
    numberLosses: 2,
    numberDraws: 1,
    numberOfPlayers: 4,
    rank: 5,
    type: SelfTeamDtoType.NORMAL,
    currentSubmissionDTO: {
      uuid: "submission-1",
      teamUuid: "team-123",
      validity: SubmissionDTOValidity.VALID,
      createdAt: new Date().toISOString(),
      name: "submission_1.zip",
      isAutoSet: false,
    },
    teamCode: "CODE123",
    creationDateTime: new Date().toISOString(),
    lastModifiedDate: new Date().toISOString(),
    isDeleted: false,
  };

  /*
  if (session) {
    //team = await getCurrentTeam();
  } else {
    redirect('/login')
  }

  if (!team) {
    redirect('/login')
  }
  */

  return (
    <div>
      <div className="flex items-center gap-4 flex-wrap">
        <SubmissionForm session={session} competition={competition} team={team} />
        <URLSearchFilter className="w-64" placeholder="Search for a submission..." initialValue={q ?? ""} />
      </div>
      <br />
      <SubmissionHistory team={team} searchSubmissionName={q ?? ""} />
    </div>
  )
}