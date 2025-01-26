'use server';

import { TeamData } from '@/interfaces/interfaces';
import { TeamInfoCard, StatsInfoCard, PieChartCard, EloGraph, MatchHistoryCard } from './components';
import { getMyLogs, getTeam, getGlickoHistory } from '@/api/api';
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default async function TeamPage() {

    const supabase = await createClient();

    const {
    data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
        return redirect('/login');
    }
    
    const team = await getTeam(session.access_token);
    const history = await getGlickoHistory(team.id, session.access_token);
    // const matchData = await getMyLogs(session.access_token);
    const matchData = [] as any;
    const winLossData = [   
        { name: "Wins", value: team.numberWins },
        { name: "Losses", value: team.numberLosses },
        { name: "Draws", value: team.numberDraws }
    ];

    const COLORS = ['#22c55e', '#ef4444'];
    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* Team Info Card */}
                <TeamInfoCard team={team} />
                {/* Stats Card */}
                <StatsInfoCard team={team} />
                {/* Team Members Card */}
                <PieChartCard winLossData={winLossData} />
                <EloGraph glickoHistory={history}/>
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Match History</CardTitle>
                    </CardHeader>
                    <div>
                        
                    </div>
                    <CardContent>
                        {matchData.map((match, index) => (
                            <MatchHistoryCard index={index}/>
                        
                        ))}
                        
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}