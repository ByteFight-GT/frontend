import { SubmissionForm } from "../../components";
import { SubmissionHistory } from "./components";

interface SubmissionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function SubmissionPage({params}: SubmissionPageProps) {
  const { competition } = await params

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Submissions
          </h1> 
          <SubmissionForm competition={competition} resub={true}/>
        </div>
        <p className="leading-7">
          View and edit your submissions for {competition}.
        </p>
      </div>
      <SubmissionHistory/>
    </div>
  )
}