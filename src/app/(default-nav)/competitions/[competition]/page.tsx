'use server'

import { createClient } from "@/utils/server";
import { SubmissionForm } from "../components";
import { getSession } from "@/api/get";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DocsButton, InfoAccordion, InstallButton, YouTubeGallery } from "./components";
import { getCurrentTeam } from "@/api/bytefight";
import { SelfTeamDto } from "@/api/model";



interface CompetitionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function CompetitionDetailsPage({params}: CompetitionPageProps) {
  const { competition } = await params

  const session = await getSession();

  let team: SelfTeamDto | null = null;

  if (session.isAuthenticated) {
    team = await getCurrentTeam().catch((e) => null);
  }

  let status = "No Team";
  let hasSubmission = false;

  if (team) {
    if (team.currentSubmissionDTO) {
      hasSubmission = true
      status = team.currentSubmissionDTO.validity!;
    } else {
      status = "No Submission";
    }
  }

  const videos = [
    {id: "tb2jSBv8pIg", title:"Kickoff"},
    {id: "MxfUBHBlwfk", title:"Getting Started"},
    {id: "C_jBaz-t_RU", title:"Installation"},
    {id: "9nGF0M1AYyE", title:"Your First Bot"},
    {id: "BQV9UjZs4Cw", title:"BFS and Queues"},
    {id:"rFuI1gfk9uw", title:"DFS and Minimax"},
    {id: "TlvcWqYJ6c0", title:"Advanced Gameplaying"},
    {id: "GpGqJbBeRnY", title: "FSM and state machines"},
    {id: "RtgPoviOEio", title: "Optimization"}
  ]       

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8 pb-12">
      {/* <Breadcrumb> */}
        {/* <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/competitions">
              Competitions and Events
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{competition}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList> */}
      {/* </Breadcrumb> */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl text-yellow-400">
            {competition}
          </h1> 
          <div className="flex flex-row gap-4">
            {team &&
              hasSubmission ?
                <Button asChild variant="outline">
                  <Link href={`${competition}/submission`}>
                    View Submission
                  </Link>
                </Button>
              :
                <SubmissionForm session={session} competition={competition} team={team} />
            }
          </div>
          
        </div>
        {/* <p className="leading-7">
          Learn more about this competition, and submit your bot.
        </p> */}
      </div>
      <div className="flex flex-col gap-4">
          <InfoAccordion/>
        <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold justify-center text-yellow-400 mt-4">Tutorial Videos</h3>
        <YouTubeGallery videos={videos} />
      </div>
        <div className="flex flex-row justify-center space-x-4">
          <InstallButton/>
          <DocsButton/>
        </div>
      </div>
    </div>
  )
}