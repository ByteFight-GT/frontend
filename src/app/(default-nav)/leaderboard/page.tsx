'use server';

import './leaderboard.css';

import LeaderboardMain from './v2/LeaderboardMain';
import EventClock from '@/components/event-clock';

export default async function LeaderboardPage() {	  
	return (
		<div className="flex flex-col max-w-6xl px-6 lg:px-8 mx-auto gap-8">
			<div className="flex flex-col lg:flex-row gap-4 justify-between">
				<h1 className="scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl">
					Leaderboard
				</h1> 
				<EventClock/>
			</div>

			<LeaderboardMain />
		</div>
	);
}