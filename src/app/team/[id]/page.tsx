'use server';

import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistory } from '../components';

interface PublicTeamPageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicTeamPage({params}: PublicTeamPageProps) {
  const { id } = await params;

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <TeamInfoCard teamId={id} isPublic={true} />
        <StatsInfoCard  teamId={id} isPublic={true}/>
        <PieChartCard  teamId={id} isPublic={true}/>
        <EloGraph  teamId={id} isPublic={true}/>
        <MatchHistory teamId={id} isPublic={true} />
      </div>
    </div>
  );
}