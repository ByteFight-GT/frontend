
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';
import { StatsCard, CreateTeamCard } from './components';
import { getSession } from '@/api/get';

export default async function TeamManagementPage() {
    const userSession = await getSession();

    const supabase = await createClient();

    const {
    data: { session },
    } = await supabase.auth.getSession();

    if (!userSession.isAuthenticated) {
        return redirect('/login');
    }
        
    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6 w-screen">Team Mangement</h1>

            <div className="flex flex-col md:flex-row">
                {/* Team Info Card */}
                <CreateTeamCard />
                {/* Stats Card */}
                {/* <StatsCard jwt={session?.access_token}/> */}
                {/* Team Members Card */}
            </div>
        </div>
    );
}