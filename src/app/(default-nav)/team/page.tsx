'use server';

import { MatchHistory } from './v2/MatchHistory';
import { getSession } from '@/api/get';
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';
import { TeamInfoHeaderLeft } from './v2/TeamInfoHeaderLeft';
import { EloGraph } from './v2/EloHistory';

import './page.css';
import { TeamInfoHeaderRight } from './v2/TeamInfoHeaderRight';
import { TeamTitleLine } from './v2/TeamTitleLine';
import Footer from '@/components/footer';
import { WDLView } from './v2/WDLView';

export default async function TeamPage() {
  const userSession = await getSession();

  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session || !userSession.isAuthenticated) {
    redirect('/login');
  }

  return (
    <>
      <div className="team-info-page">

        <TeamTitleLine />
        <div className='flex justify-between flex-wrap gap-8'>
          <TeamInfoHeaderLeft />
          <TeamInfoHeaderRight session={session} />
        </div>

        <br /><br />

        <div className='team-page-cards-layout'>
          <div className='row-span-2 col-span-1'>
            <MatchHistory session={session} teamId={null} isPublic={false} />
          </div>

          <div className='row-span-1 col-span-1'>
            <WDLView />
          </div>
          <div className='row-span-1 col-span-1'>
            <EloGraph session={session} isPublic={false}/>
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}