'use server';

import { createClient } from '@/utils/server';
import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistory, ScrimmageButton } from '../components';

interface PublicTeamPageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicTeamPage({params}: PublicTeamPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  return (
    <div className="min-h-screen p-8">
      <div className="flex flex-row justify-between">
        <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
        <ScrimmageButton session={session} teamId={id}/>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TeamInfoCard teamId={id} isPublic={true} />
        <StatsInfoCard  teamId={id} isPublic={true}/>
        <PieChartCard  teamId={id} isPublic={true}/>
        <EloGraph  teamId={id} isPublic={true}/>
        <MatchHistory teamId={id} isPublic={true} session={session}/>
      </div>
    </div>
  );
}