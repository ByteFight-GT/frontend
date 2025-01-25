import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { SubmissionForm } from "../components";

interface CompetitionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function CompetitionDetailsPage({params}: CompetitionPageProps) {
  const { competition } = await params

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            {competition}
          </h1> 
          <Dialog>
            <DialogTrigger>
              Submit Bot
            </DialogTrigger>
            <SubmissionForm competition={competition}/>
          </Dialog>
        </div>
        <p className="leading-7">
          Learn more about this competition, and submit your bot.
        </p>
      </div>
      <div>
        <p>blah blah blah</p>
      </div>
    </div>
  )
}