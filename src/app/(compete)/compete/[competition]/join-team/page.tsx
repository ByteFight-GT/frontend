import { redirect } from "next/navigation";
import { JoinTeamCard, CreateTeamCard } from "./components";
import { getSession } from "@/api/get";
import { getMyCompetitionTeam } from "@/api/bytefight";


interface JoinTeamPageProps {
  params: Promise<{ competition: string }>;
}

export default async function TeamManagementPage({ params }: JoinTeamPageProps) {
  const userSession = await getSession();
  const {competition : competitionSlug} = await params;

  if (!userSession.isAuthenticated) {
    redirect('/login');
  }

  let hasTeam = false;
  console.log(competitionSlug)
  try {
    const team = await getMyCompetitionTeam(competitionSlug);
    if (team) {
      console.log(team)
      hasTeam = true;
    }
  } catch (error) {
    console.log(error)
  }

  // 4. Redirect OUTSIDE the try/catch block so Next.js doesn't swallow it
  if (hasTeam) {
    redirect(`/compete/${competitionSlug}/team`);
  }
  
  // 5. If they are logged in but have no team, show the cards
  return (
    <div>
      <h1 className="compete-subpage-header">Join or Create Team</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <CreateTeamCard />
        <JoinTeamCard />
      </div>
    </div>
  );
}