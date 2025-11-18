'use server';

import { redirect } from 'next/navigation';
import { getPlayer, getSession } from '@/api/get';
import { UserInfoCard } from './components/ProfileInfoCard';
import { TeamInfoCard } from './components/TeamInfoCard';
import { BadgesCard } from './components/BadgesCard';


export default async function ProfilePage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	const mePlayer = await getPlayer();

	return (
		<div className="w-[90vw] mx-auto">
			<h1 className="text-3xl font-bold">Profile</h1>
			
			<br />

			<div className="grid gap-6 md:grid-cols-2">
				<UserInfoCard player={mePlayer} />
				<TeamInfoCard />
				<BadgesCard />
			</div>
		</div>
	);
}