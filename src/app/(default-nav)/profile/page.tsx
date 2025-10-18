'use server';

import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';
import { AchievementsCard, TeamInfoCard, UserInfoCard } from './components';
import { getPlayer, getSession } from '@/api/get';


export default async function ProfilePage() {
    const supabase = await createClient();

    const {
    data: { session },
    } = await supabase.auth.getSession();

    const userSession = await getSession();

    if (!userSession.isAuthenticated) {
        return redirect('/login');
    }

    const mePlayer = await getPlayer();

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* User Info Card */}
                <UserInfoCard player={mePlayer} />

                {/* Team Card */}
                <TeamInfoCard session={session} />

                {/* Achievements Card */}
                <AchievementsCard session={session} />
            </div>
        </div>
    );
}