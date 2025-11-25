'use server';

import { GenericPage } from '@/components/generic-page';
import './leaderboard.css';

import LeaderboardMain from './v2/LeaderboardMain';
import EventClock from '@/components/event-clock';

export default async function LeaderboardPage() {	  
	return (
		<GenericPage variant="thin" titleEle={
			<div className="flex flex-col lg:flex-row gap-4 justify-between">
				<h1 className="scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl">
					Leaderboard
				</h1> 
				<EventClock/>
			</div>
		}>
			<LeaderboardMain />
		</GenericPage>
	);
}