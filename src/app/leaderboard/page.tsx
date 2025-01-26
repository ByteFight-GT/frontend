import { getLeaderboardPublicAll } from '@/api/api';
import LeaderboardTable from './components';


export default async function LeaderboardPage() {
    const leaderboard = await getLeaderboardPublicAll();
    console.log(leaderboard);
    return (
        <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-row justify-between">
                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Leaderboard
                </h1> 
                </div>
                <p className="leading-7">
                See where your team stacks up.
                </p>
            </div>
            <LeaderboardTable leaderboard={leaderboard}/>
        </div>
    );
}