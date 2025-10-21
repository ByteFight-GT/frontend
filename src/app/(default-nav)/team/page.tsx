'use server';

import { MatchHistory } from './v2/MatchHistory';
import { getSession } from '@/api/get';
import { createClient } from '@/utils/server';
import { notFound, redirect } from 'next/navigation';
import { TeamInfoHeaderLeft } from './v2/TeamInfoHeaderLeft';
import { EloGraph } from './v2/EloHistory';

import './page.css';
import { TeamInfoHeaderRight } from './v2/TeamInfoHeaderRight';
import { TeamTitleLine } from './v2/TeamTitleLine';
import Footer from '@/components/footer';
import { WDLView } from './v2/WDLView';
import { getCurrentTeam } from '@/api/bytefight';

export default async function TeamPage() {
  const session = await getSession();

  const myTeam = await getCurrentTeam().catch(e => null);

  if(!myTeam) {
    return notFound();
  }

  const myTeamUuid = myTeam?.uuid;

  return (
    <>
      <div className="team-info-page">

        <TeamTitleLine team={myTeam} />
        <div className='flex justify-between flex-wrap gap-8'>
          <TeamInfoHeaderLeft />
          <TeamInfoHeaderRight />
        </div>

        <br /><br />

        <div className='team-page-cards-layout'>
          <div className='row-span-2 col-span-1'>
            <MatchHistory isMyTeam={true} teamUuid={myTeamUuid!} isPublic={false} />
          </div>

          <div className='row-span-1 col-span-1'>
            <WDLView />
          </div>
          <div className='row-span-1 col-span-1'>
            <EloGraph teamUuid={myTeamUuid!} isMyTeam={true} isPublic={false}/>
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}