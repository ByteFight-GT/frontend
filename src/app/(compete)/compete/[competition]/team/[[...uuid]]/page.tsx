import { MatchHistory } from "../v2/MatchHistory";
import { notFound, redirect } from "next/navigation";
import { EloGraph } from "../v2/EloHistory";

import "../page.css";
import { TeamTitleLine } from "../v2/TeamTitleLine";
import { TeamInfoHeader } from "../v2/TeamInfoHeader";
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


  if (!myTeam && !uuid) {
    redirect(`/compete/${competition}/join-team`);
  }
  const myTeamUuid = myTeam?.uuid;
  const urlUuid = uuid?.[0];
  const isMyTeam = Boolean(!urlUuid || (myTeamUuid && urlUuid === myTeamUuid));

  const targetUuid = isMyTeam ? myTeamUuid : urlUuid;

  if (!targetUuid) return notFound();

  const team: PublicTeamDto | SelfTeamDto | null = isMyTeam
    ? myTeam
    : await getPublicTeamByUuid(targetUuid).catch(() => null);

  if(!team){
    return notFound();
  }

  const session = await getSession();

  return (
    <>
      <div className="team-info-page">
        {/* <Link href="/compete/leaderboard" className="text-secondary-foreground hover:underline">
          &larr; View Leaderboard
        </Link> */}

        <TeamTitleLine team={team} isMyTeam={isMyTeam} />
        <TeamInfoHeader
          myTeam={myTeam}
          team={team}
          session={session}
          isMyTeam={isMyTeam}
          teamUuid={targetUuid}
        />
        <WDLView team={team} />

        <div className="compete-page-cards-layout mt-4">
          <div className="flex min-w-0 flex-col gap-3">
            <MatchHistory teamUuid={targetUuid} isMyTeam={isMyTeam} />
            <AchievementsShowcase team={team} />
          </div>

          {/* right column on desktop. when the layout is a single column, it goes above the cards */}
          <div className="order-first min-w-0 xl:order-last">
            <EloGraph teamUuid={targetUuid} />
          </div>
        </div>
      </div>
    </>
  );
}
