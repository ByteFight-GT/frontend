'use server'

import { createClient } from "@/utils/server";
import { SubmissionForm } from "../components";
import { getTeam } from "@/api/get";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import Rules from "../../markdown/rules.md";
import { CompetitonRulesMd, GameRulesMd } from "./components";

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
                <SubmissionForm competition={competition} team={team} jwt={session?.access_token}/>
            }
          </div>
          
        </div>
        {/* <p className="leading-7">
          Learn more about this competition, and submit your bot.
        </p> */}
      </div>
      <div className="flex flex-col gap-4">
        <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
            <AccordionTrigger><h1 className="text-2xl font-bold">Game Rules</h1></AccordionTrigger>
            <AccordionContent>
            <GameRulesMd />
            </AccordionContent>
            </AccordionItem> 
        <AccordionItem value="item-2">
            <AccordionTrigger><h1 className="text-2xl font-bold">ByteFight 2025: Competition Rules</h1></AccordionTrigger>
            <AccordionContent>
            <CompetitonRulesMd />
            </AccordionContent>
            </AccordionItem>         
        </Accordion>
      </div>
    </div>
  )
}