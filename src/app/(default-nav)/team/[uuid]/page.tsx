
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
  params: Promise<{ uuid: string }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const teamUuid = (await params).uuid;
  
  const myTeamUuid = await getCurrentTeam().then((team) => team.uuid).catch((e: any) => null);
  const team = await getTeam(teamUuid).catch(() => null);

  if (!team) {
    return notFound();
  }

  const isMyTeam = (myTeamUuid != null) && team.uuid == myTeamUuid;

  return (
    <>
      <div className="team-info-page">

        <TeamTitleLine team={team} />
        <div className='flex justify-between flex-wrap gap-8'>
          <TeamInfoHeaderLeft />
          <TeamInfoHeaderRight />
        </div>

        <br /><br />

        <div className='team-page-cards-layout'>
          <div className='row-span-2 col-span-1'>
            <MatchHistory isMyTeam={true} teamUuid={teamUuid} isPublic={false} />
          </div>

          <div className='row-span-1 col-span-1'>
            <WDLView />
          </div>
          <div className='row-span-1 col-span-1'>
            <EloGraph teamUuid={teamUuid} isMyTeam={true} isPublic={false} />
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}