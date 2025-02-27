'use server'

import { createClient } from "@/utils/server";
import { SubmissionForm } from "../components";
import { getTeam } from "@/api/get";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";

interface CompetitionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function CompetitionDetailsPage({params}: CompetitionPageProps) {
  const { competition } = await params

  const supabase = await createClient();
    
  const {
    data: { session },
  } = await supabase.auth.getSession();

  let team;

  if (session) {
    team = await getTeam(session.access_token);
  }
  
  if (team.error) {
    redirect('/team-management')
  }

  let status = "No Team";
  let hasSubmission = false;

  if (session) {
    const team = await getTeam(session.access_token);
    if (team.currentSubmissionDTO) {
      hasSubmission = true
      status = team.currentSubmissionDTO.validity;
    } else {
      status = "No Submission";
    }
  }
    

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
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
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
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
                <SubmissionForm competition={competition} team={team} jwt={session?.access_token}/>
            }
          </div>
          
        </div>
        {/* <p className="leading-7">
          Learn more about this competition, and submit your bot.
        </p> */}
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0">
          How to Submit Your Bot
        </h2>
        <p>You must submit a .zip file. This .zip file should contain the file you submitted to Gradescope and MUST be named 'submission.py'.</p>
        <p>New matches are generated every hour. During match generation, you will be given 4 matches against players similar to your ELO. You can track when the next matches will be on the Leaderboard Page.</p>
        <p>NOTE: Where your rooks are initially placed is randomized. This is to mitigate the advantage of the first mover.</p>
        <p>You have until Feb 16 11:59 AoE (7:59 am EST 2/17) to submit your agent to participate. After the deadline, a final round will be played for all participants to determine a final leaderboard. The top 1% of this final leaderboard will get 10 bonus points, the rest of the top 5% will get 6 bonus points, and after that the rest of the top 10% of submissions will receive 3 bonus points. Good luck!</p>
      </div>
    </div>
  )
}