'use server';

import { redirect } from 'next/navigation';
import { getSession } from '@/api/get';
import { GenericPage, NotificationHistory } from '@/components';

export default async function NotificationsPage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	return (
		<GenericPage
			variant="thin"
			titleEle="Notifications"
			subtitleEle="Announcements for the whole site and for competitions you're on a team in."
		>
			<NotificationHistory userId={userSession.user?.uuid} />
		</GenericPage>
	);
}
