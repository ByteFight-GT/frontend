'use server';

import { createClient } from '@/utils/server';
import { getPlayer, getTeam } from '@/api/api';
import { redirect } from 'next/navigation';
import { AchievementsCard, TeamInfoCard, UserInfoCard } from './components';


export default async function ProfilePage() {
    // This would typically come from our endpoint later
    const supabase = await createClient();

    const {
    data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
        return redirect('/login');
    }

    const player = await getPlayer(session.access_token);
    const team = await getTeam(session.access_token);
    console.log(team);
    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* User Info Card */}
                <UserInfoCard player={player} />

                {/* Team Card */}
                {player.hasTeam && <TeamInfoCard team={team} />}

                {/* Achievements Card */}
                <AchievementsCard player={player} />
            </div>
        </div>
    );
}