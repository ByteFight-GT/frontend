'use server';

import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistory } from './components';
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';


export default async function TeamPage() {

    const supabase = await createClient();

    const {
    data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
        return redirect('/login');
    }

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* Team Info Card */}
                <TeamInfoCard session={session}/>
                {/* Stats Card */}
                <StatsInfoCard session={session}/>
                {/* Team Members Card */}
                <PieChartCard session={session} />
                <EloGraph session={session}/>
                <MatchHistory access_token={session.access_token} />
            </div>
        </div>
    );
}