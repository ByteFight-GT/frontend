import { createClient } from "@/utils/server";
import { SubmissionForm } from "../../components";
import { SubmissionHistory } from "./components";
import { getTeam, getTeamSubmissions } from "@/api/get";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { redirect } from "next/navigation";
import generateV4ReadSignedUrl from "@/lib/actions";

interface SubmissionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function SubmissionPage({params}: SubmissionPageProps) {
  const { competition } = await params

  const supabase = await createClient();
      
  const {
    data: { session },
  } = await supabase.auth.getSession();

  let team;
  let submissions;

  if (session) {
    team = await getTeam(session.access_token);
    submissions = await getTeamSubmissions(session.access_token);
  }

  if (!team) {
    redirect('/')
  }

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/competitions">
              Competitions and Events
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/competitions/${competition}`}>{competition}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Submissions</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Submissions
          </h1> 
          <SubmissionForm competition={competition} team={team} jwt={session?.access_token}/>
        </div>
        <p className="leading-7">
          View and edit your submissions for {competition}.
        </p>
      </div>
      <SubmissionHistory team={team} submissions={submissions} jwt={session?.access_token}/>
    </div>
  )
}