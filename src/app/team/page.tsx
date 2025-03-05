'use server';

import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistory, ScrimmageButton } from './components';
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';

export default async function TeamPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen p-8">
      <div className="flex flex-row justify-between">
        <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
        <ScrimmageButton session={session} teamId={null}/>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TeamInfoCard session={session} isPublic={false} />
        <StatsInfoCard session={session} isPublic={false}/>
        <PieChartCard session={session} isPublic={false} />
        <EloGraph session={session} isPublic={false}/>
        <MatchHistory session={session} isPublic={false}/>
      </div>
    </div>
  );
}