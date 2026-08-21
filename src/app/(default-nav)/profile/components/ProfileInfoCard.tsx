'use client';

import React from 'react';

import { SelfPlayerDto, SelfUserDto } from '@/api/model';
import { EditProfile } from './EditProfile';
import { Button, Card, CardContent, CardHeader } from '@/components';
import Link from 'next/link';
import { SessionInfo } from '@/api/get';

interface UserInfoCardProps {
	player: SelfPlayerDto;
	session: SessionInfo;
}

const AVATARS_ENABLED = false;

export function UserInfoCard(props: UserInfoCardProps) {
	const [displayName, setDisplayName] = React.useState<string>(props.player.username);

	React.useEffect(() => {
		setDisplayName(props.player.username);
	}, [props.player.username]);

	const fmtCreationDate = new Date(props.player.timestampsDto.createdAt).toLocaleDateString();

	return (
		<Card>
			<CardHeader>
				<h2>Profile Information</h2>
			</CardHeader>
			<CardContent className="space-y-4 mt-4">
				<div className="flex items-center gap-4">
					<div className="w-20 h-20 rounded-full border bg-muted flex items-center justify-center text-2xl font-semibold text-muted-foreground">
						{displayName.charAt(0).toUpperCase()}
					</div>
				</div>
				<div>
					<p className="text-sm text-muted-foreground">Username</p>
					<p className="text-lg font-medium">{displayName}</p>
				</div>
				<div>
					<p className="text-sm text-muted-foreground">Email</p>
					<p className="text-lg font-medium">{props.session.user?.email}</p>
				</div>
				<div>
					<p className="text-sm text-muted-foreground">Account Created</p>
					<p className="text-lg font-medium">{fmtCreationDate}</p>
				</div>
				<div className='flex flex-wrap flex-col md:flex-row gap-2 mt-4'>
					<Button
						disabled={!AVATARS_ENABLED}
						title="Profile pictures are temporarily unavailable."
					>
						Change Profile Picture
					</Button>
					<EditProfile currentName={displayName} onNameUpdate={setDisplayName}/>
					<Button variant="destructive">
						<Link href="/reset-password">Reset Password</Link>
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}