import { getSession } from "@/api/get";
import { getMyCompetitionTeam } from "@/api/bytefight";
import { TeamSearchClient } from "./TeamSearchClient";

interface SearchTeamPageProps {
  params: Promise<{ competition: string }>;
}

export default async function SearchTeamPage({ params }: SearchTeamPageProps) {
  const [{ competition: competitionSlug }, session] = await Promise.all([
    params,
    getSession(),
  ]);

  let hasTeam = false;
  if (session.isAuthenticated) {
    try {
      await getMyCompetitionTeam(competitionSlug);
      hasTeam = true;
    } catch {
      hasTeam = false;
    }
  }

  return (
    <TeamSearchClient
      competitionSlug={competitionSlug}
      isAuthenticated={session.isAuthenticated}
      hasTeam={hasTeam}
      userEmail={session.user?.email ?? null}
    />
  );
}
