import React from 'react';

import { PublicPlayerDto } from '@/api/model';
import { UserName } from '@/components/UserName/UserName';

import { ProfileLinks } from './ProfileLinks';
import { cleanText } from '../profileText';

interface PublicProfileHeaderProps {
	player: PublicPlayerDto;
}

/** Avatars are not exposed publicly yet, so fall back to the username initial. */
function ProfileAvatar({ username }: { username: string }) {
	return (
		<div className="w-28 h-28 shrink-0 rounded-full border bg-muted flex items-center justify-center text-2xl font-semibold text-muted-foreground">
			{username.charAt(0).toUpperCase()}
		</div>
	);
}

export function PublicProfileHeader({ player }: PublicProfileHeaderProps) {
	const joinedDate = new Date(player.timestampsDto.createdAt).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	});

	const fullName = cleanText(player.fullName);

	const school = cleanText(player.school);
	const major = cleanText(player.major);

	// School / major are both optional; only show the separator when both exist.
	const affiliation = [school, major && `Major: ${major}`].filter(Boolean).join(' · ');

	return (
		<div className="flex items-center gap-4">
			<ProfileAvatar username={player.username} />

			<div className="min-w-0">
				<h1 className="text-4xl lg:text-5xl font-bold break-words">
					<UserName
						// The dev styling paints the name with a gradient, so leave its color alone.
						className={player.dev ? undefined : 'text-foreground'}
						username={player.username}
						isDev={player.dev}
						noLink
					/>
				</h1>

				{fullName && (
					<p className="text-lg text-secondary-foreground mt-1">{fullName}</p>
				)}
				{affiliation && (
					<p className="text-sm text-muted-foreground mt-1">{affiliation}</p>
				)}

				<ProfileLinks player={player} />

				<p className="text-sm text-muted-foreground mt-1">Joined {joinedDate}</p>
			</div>
		</div>
	);
}
