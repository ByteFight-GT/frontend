
'use server';

import { MatchHistory } from '../v2/MatchHistory';
import { notFound, redirect } from 'next/navigation';
import { TeamInfoHeaderLeft } from '../v2/TeamInfoHeaderLeft';
import { EloGraph } from '../v2/EloHistory';

import '../page.css';
import { TeamInfoHeaderRight } from '../v2/TeamInfoHeaderRight';
import { TeamTitleLine } from '../v2/TeamTitleLine';
import Footer from '@/components/footer';
import { WDLView } from '../v2/WDLView';
import { getCurrentTeam, getTeam } from '@/api/bytefight';

interface PublicTeamPageProps {
  params: Promise<{ uuid?: string }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const myTeam = await getCurrentTeam().catch((e: any) => null);
  const myTeamUuid = myTeam?.uuid;
  const urlUuid = (await params).uuid;
  const isMyTeam = Boolean(!urlUuid || (myTeamUuid && urlUuid === myTeamUuid));

  const targetUuid = isMyTeam ? myTeamUuid : urlUuid;

  if (!targetUuid) return notFound();
  
  const team = isMyTeam ? (myTeam) : (await getTeam(targetUuid).catch(() => null));

  if (!team) {
    return notFound();
  }

  return (
    <>
      <div className="team-info-page">

        <TeamTitleLine team={team} />
        <div className='flex justify-between flex-wrap gap-8'>
          <TeamInfoHeaderLeft team={team} />
          <TeamInfoHeaderRight isMyTeam={isMyTeam} teamUuid={targetUuid} />
        </div>

        <br /><br />

        <div className='team-page-cards-layout'>
          <div className='row-span-2 col-span-1'>
            <MatchHistory isMyTeam={isMyTeam} teamUuid={targetUuid} isPublic={!isMyTeam} />
          </div>

          <div className='row-span-1 col-span-1'>
            <WDLView team={team} />
          </div>
          <div className='row-span-1 col-span-1'>
            <EloGraph teamUuid={targetUuid} isMyTeam={isMyTeam} isPublic={!isMyTeam} />
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}