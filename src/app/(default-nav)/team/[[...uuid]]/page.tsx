import { MatchHistory } from "../v2/MatchHistory";
import { notFound } from "next/navigation";
import { EloGraph } from "../v2/EloHistory";

import "../page.css";
import { TeamPageWrapper } from "../v2/TeamPageWrapper";
import { WDLView } from "../v2/WDLView";
import { getCurrentTeam, getTeam } from "@/api/bytefight";
import { getSession } from "@/api/get";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { AchievementsShowcase } from "../v2/AchievementsShowcase";
import { LeaveTeam } from "../v2/LeaveTeam";

interface PublicTeamPageProps {
  params: Promise<{ uuid?: string }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const myTeam =
    (await getCurrentTeam().catch((e) =>
      null
    )) || null;
  const myTeamUuid = myTeam?.uuid;
  const urlUuid = (await params).uuid!;
  const isMyTeam = Boolean(!urlUuid || (myTeamUuid && urlUuid === myTeamUuid));

  const targetUuid = isMyTeam ? myTeamUuid : urlUuid[0];

  if (!targetUuid) return notFound();

  const team: PublicTeamDto | SelfTeamDto | null = isMyTeam
    ? myTeam
    : await getTeam(targetUuid).catch(() => null);

  if (!team) {
    return notFound();
  }

  const session = await getSession();

  return (
    <>
      <div className="team-info-page">
        <TeamPageWrapper
          team={team}
          session={session}
          isMyTeam={isMyTeam}
          teamUuid={targetUuid}
        />

        <br />

        <div className="team-page-cards-layout">
          <div className="lg:row-span-3 lg:row-start-1 row-start-3 lg:col-start-1 col-start-1">
            <MatchHistory teamUuid={targetUuid} />
          </div>

          <div className="lg:row-start-1 row-start-1 lg:col-start-2 col-start-1">
            <WDLView team={team} />
          </div>
          <div className="lg:row-start-2 row-start-2 lg:col-start-2 col-start-1">
            <EloGraph teamUuid={targetUuid} />
          </div>
          <div className="lg:row-start-3 row-start-4 lg:col-start-2 col-start-1">
            <AchievementsShowcase team={team} />
          </div>
        </div>

        {isMyTeam &&
          <div className="mt-5 flex justify-end">
            <LeaveTeam team={team as SelfTeamDto} />
          </div>}
      </div>
    </>
  );
}
