import { MatchHistory } from "../v2/MatchHistory";
import { notFound } from "next/navigation";
import { EloGraph } from "../v2/EloHistory";

import "../page.css";
import { TeamPageTop } from "../v2/TeamPageTop";
import { WDLView } from "../v2/WDLView";
import { getMyCompetitionTeam, getPublicTeamByUuid } from "@/api/bytefight";
import { getSession } from "@/api/get";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { AchievementsShowcase } from "../v2/AchievementsShowcase";
import Link from "next/link";

interface PublicTeamPageProps {
  params: Promise<{
    uuid?: string[];
    competition: string;
  }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const { competition, uuid } = await params;
  const myTeam =
    (await getMyCompetitionTeam(competition).catch(() => null)) || null;
  const myTeamUuid = myTeam?.uuid;
  const urlUuid = uuid?.[0];
  const isMyTeam = Boolean(!urlUuid || (myTeamUuid && urlUuid === myTeamUuid));

  const targetUuid = isMyTeam ? myTeamUuid : urlUuid;

  if (!targetUuid) return notFound();

  const team: PublicTeamDto | SelfTeamDto | null = isMyTeam
    ? myTeam
    : await getPublicTeamByUuid(targetUuid).catch(() => null);

  if (!team) {
    return notFound();
  }

  const session = await getSession();

  return (
    <>
      <div className="team-info-page">
        {/* <Link href="/leaderboard" className="text-secondary-foreground hover:underline">
          &larr; View Leaderboard
        </Link>*/}

        <TeamPageTop
          team={team}
          session={session}
          isMyTeam={isMyTeam}
          teamUuid={targetUuid}
          competitionSlug={competition}
        />

        <br />

        <div className="team-page-cards-layout">
          <div className="lg:row-span-3 lg:row-start-1 row-start-3 lg:col-start-1 col-start-1">
            <MatchHistory
              competitionSlug={competition}
              teamUuid={targetUuid}
              isMyTeam={isMyTeam}
            />
          </div>

          {/* <div className="lg:row-start-1 row-start-1 lg:col-start-2 col-start-1">
            <WDLView team={team} />
          </div> */}
          {/* <div className="lg:row-start-2 row-start-2 lg:col-start-2 col-start-1">
            <EloGraph teamUuid={targetUuid} />
          </div>
          <div className="lg:row-start-3 row-start-4 lg:col-start-2 col-start-1">
            <AchievementsShowcase team={team} />
          </div> */}
        </div>
      </div>
    </>
  );
}
