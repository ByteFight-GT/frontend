import { useIsMobile } from '@/hooks/use-mobile';
import LeaderboardTable from './components';
import EventClock from '@/components/event-clock';
import { createClient } from '@/utils/server';

export default async function LeaderboardPage() {
    const supabase = await createClient();
      
    const {
    data: { session },
    } = await supabase.auth.getSession();

    return (
        <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-row justify-between">
                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Leaderboard
                </h1> 
                {/* {<EventClock/>} */}
                </div>
                <p className="leading-7">
                See where your team stacks up.
                </p>
            </div>
            <LeaderboardTable session={session}/>
        </div>
    );
}