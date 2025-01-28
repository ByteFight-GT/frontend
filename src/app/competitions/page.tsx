import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Competition } from "@/interfaces/interfaces";
import { CompetitionRow } from "./components";
import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";
import { getTeam, getTeamsWithSubmission } from "@/api/get";


const competitionsData: Competition[] = [
  {
    title: "CS6601",
    numberOfTeams: 12,
    startDate: "2025-02-3",
    endDate: "2025-02-17",
  },
];

export default async function CompetitionsPage() {

  const supabase = await createClient();
  
  const {
    data: { session },
  } = await supabase.auth.getSession();


  let status = "No Team";

  if (session) {
    const team = await getTeam(session.access_token);
    if (team.currentSubmissionDTO) {
      status = team.currentSubmissionDTO.validity;
    } else {
      status = "No Submission";
    }
  }

  const numSubmissions = await getTeamsWithSubmission();

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Events and Competitions
          </h1> 
        </div>
        <p className="leading-7">
          Explore past, current and future events and competitions.
        </p>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Number of Teams</TableHead>
            <TableHead>Start</TableHead>
            <TableHead>End</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {competitionsData.map((competition, index) => (
            <CompetitionRow key={index} competition={competition} status={status} numSubmissions={numSubmissions}/>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}