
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
  params: Promise<{ id: number }>;
}

export default async function PublicTeamPage({ params }: PublicTeamPageProps) {
  const teamId = (await params).id;
  
  const myTeamId = await getCurrentTeam().then((team) => team.id).catch((e: any) => null);
  const team = await getTeam(teamId).catch(() => null);

  if (!team) {
    return notFound();
  }

  const isMyTeam = (myTeamId != null) && team.id == myTeamId;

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
            <MatchHistory isMyTeam={true} teamId={teamId} isPublic={false} />
          </div>

          <div className='row-span-1 col-span-1'>
            <WDLView />
          </div>
          <div className='row-span-1 col-span-1'>
            <EloGraph teamId={teamId} isMyTeam={true} isPublic={false} />
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}