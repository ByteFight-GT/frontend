'use server';

import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import {
	getProfileCompetitions,
	getProfileStats,
	getPublicPlayerProfileByUsername,
} from '@/api/bytefight';
import { PlayerCompetitionDto, ProfileStatsDto, PublicPlayerDto } from '@/api/model';
import { ApiError } from '@/app/types/api-error';
import { GenericPage } from '@/components';
import { profilePath } from '@/utils/profile';

import { PublicProfileHeader } from './components/PublicProfileHeader';
import { AboutCard } from './components/AboutCard';
import { StatsCard } from './components/StatsCard';
import { CompetitionHistoryCard } from './components/CompetitionHistoryCard';

interface PublicProfilePageProps {
	params: Promise<{
		username: string;
	}>;
}

/**
 * Fetches the public profile, or null if no player owns that username.
 * Any other failure (backend down, 5xx) is rethrown so it surfaces as an error
 * instead of masquerading as a missing profile.
 *
 * NOTE: an unknown username currently comes back as 401, not 404 - the
 * webserver's NOT_FOUND is re-dispatched to /error, which Spring Security
 * rejects for anonymous callers. This endpoint takes no credentials, so a 401
 * here can only mean "no such player". Once the webserver returns a real 404,
 * the 401 case can be dropped.
 */
const PROFILE_MISSING_STATUSES = [404, 401];

async function getPublicProfile(username: string): Promise<PublicPlayerDto | null> {
	try {
		return await getPublicPlayerProfileByUsername(username);
	} catch (e) {
		if (e instanceof ApiError && PROFILE_MISSING_STATUSES.includes(e.status)) {
			return null;
		}
		throw e;
	}
}

/**
 * Teams/competitions the player is publicly associated with. Returns null on
 * failure so the card can show an error without taking down the whole profile.
 */
async function getCompetitionHistory(uuid: string): Promise<PlayerCompetitionDto[] | null> {
	try {
		return await getProfileCompetitions(uuid);
	} catch {
		return null;
	}
}

/** Career stats. Returns null on failure so the card can degrade on its own. */
async function getStats(uuid: string): Promise<ProfileStatsDto | null> {
	try {
		return await getProfileStats(uuid);
	} catch {
		return null;
	}
}

export async function generateMetadata(props: PublicProfilePageProps): Promise<Metadata> {
	const { username } = await props.params;
	const player = await getPublicProfile(username).catch(() => null);

	if (!player) {
		return { title: 'Profile Not Found | ByteFight' };
	}

	return {
		title: `${player.username} | ByteFight`,
		description: player.description || `${player.username}'s ByteFight profile.`,
	};
}

/**
 * Public player profile at /profile/{username}.
 *
 * Everything rendered here comes from PublicPlayerDto, which is what the
 * webserver exposes to anyone. No session/private data (email, resume,
 * submissions, ...) belongs on this page - that lives on /profile.
 */
export default async function PublicProfilePage(props: PublicProfilePageProps) {
	const { username } = await props.params;
	const player = await getPublicProfile(username);

	if (!player) {
		return notFound();
	}

	if (player.username !== username) {
		redirect(profilePath(player.username));
	}

	const [stats, competitions] = await Promise.all([
		getStats(player.uuid),
		getCompetitionHistory(player.uuid),
	]);

	return (
		<GenericPage>
			<PublicProfileHeader player={player} />

			<div className="flex flex-col gap-6 mt-6">
				<div className="flex max-lg:flex-col lg:flex-row gap-6">
					<AboutCard player={player} />
					<StatsCard stats={stats} />
				</div>

				<CompetitionHistoryCard player={player} competitions={competitions} />
			</div>

		</GenericPage>
	);
}
