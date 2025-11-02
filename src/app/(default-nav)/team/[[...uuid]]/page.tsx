
'use server';

import { MatchHistory } from '../v2/MatchHistory';
import { notFound } from 'next/navigation';
import { TeamInfoHeaderLeft } from '../v2/TeamInfoHeaderLeft';
import { EloGraph } from '../v2/EloHistory';

import '../page.css';
import { TeamInfoHeaderRight } from '../v2/TeamInfoHeaderRight';
import { TeamTitleLine } from '../v2/TeamTitleLine';
import Footer from '@/components/footer';
import { WDLView } from '../v2/WDLView';
import { getCurrentTeam, getTeam } from '@/api/bytefight';
import { getSession } from '@/api/get';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';
import { AchievementsShowcase } from '../v2/AchievementsShowcase';

interface PublicTeamPageProps {
  params: Promise<{ uuid?: string }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const myTeam = await getCurrentTeam().catch((e) => console.error('Error fetching current team:', e)) || null;
  const myTeamUuid = myTeam?.uuid;
  const urlUuid = (await params).uuid;
  const isMyTeam = Boolean(!urlUuid || (myTeamUuid && urlUuid === myTeamUuid));

  const targetUuid = isMyTeam ? myTeamUuid : urlUuid;

  if (!targetUuid) return notFound();
  
  const team: PublicTeamDto | SelfTeamDto | null = isMyTeam ? (myTeam) : (await getTeam(targetUuid).catch(() => null));

  if (!team) {
    return notFound();
  }

  const session = await getSession();

  return (
    <>
      <div className="team-info-page">

        <TeamTitleLine team={team} />
        <div className='flex justify-between flex-wrap lg:gap-8 gap-4'>
          <TeamInfoHeaderLeft team={team} />
          <TeamInfoHeaderRight session={session} isMyTeam={isMyTeam} team={team} teamUuid={targetUuid} />
        </div>

        <br />

        <div className='team-page-cards-layout'>
          <div className='lg:row-span-3 lg:row-start-1 row-start-3 lg:col-start-1 col-start-1'>
            <MatchHistory teamUuid={targetUuid} />
          </div>

          <div className='lg:row-start-1 row-start-1 lg:col-start-2 col-start-1'>
            <WDLView team={team} />
          </div>
          <div className='lg:row-start-3 row-start-2 lg:col-start-2 col-start-1'>
            <EloGraph teamUuid={targetUuid} />
          </div>
          <div className='lg:row-start-2 row-start-4 lg:col-start-2 col-start-1'>
            <AchievementsShowcase team={team} />
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}