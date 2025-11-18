'use server';

import { redirect } from 'next/navigation';
import { JoinTeamCard, CreateTeamCard } from './components';
import { getSession } from '@/api/get';

export default async function TeamManagementPage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}
		
	return (
		<div className="w-[90vw] mx-auto">
			<h1 className="text-3xl font-bold">Team Management</h1>
			<br />

			<div className="grid gap-6 md:grid-cols-2">
				<CreateTeamCard />
				<JoinTeamCard />
			</div>
		</div>
	);
}