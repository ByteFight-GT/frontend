'use server';

import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistory } from './components';
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';

export default async function TeamPage({
    searchParams,
  }: {
    searchParams: Promise<{ [key: string]: string | undefined }>
  }) {
  const params = await searchParams;
  const otherTeamId = params.teamId || null; 
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <TeamInfoCard session={session} otherTeamId={otherTeamId} />
        <StatsInfoCard session={session}  otherTeamId={otherTeamId}/>
        <PieChartCard session={session} otherTeamId={otherTeamId} />
        <EloGraph session={session}  otherTeamId={otherTeamId}/>
        <MatchHistory session={session} otherTeamId={otherTeamId} />
      </div>
    </div>
  );
}