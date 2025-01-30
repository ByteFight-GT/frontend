import { Competition } from "@/interfaces/interfaces";
import CompetitionTable, { CompetitionRow } from "./components";
import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";
import { getTeam, getTeamsWithSubmission } from "@/api/get";



export default async function CompetitionsPage() {

  const supabase = await createClient();
  
  const {
    data: { session },
  } = await supabase.auth.getSession();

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
        <CompetitionTable session={session}/>
    </div>
  )
}