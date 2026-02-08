'use client';

import React from 'react';

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SelfPlayerDto, SelfUserDto } from '@/api/model';
import { EditProfile } from './EditProfile';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SessionInfo } from '@/api/get';

interface UserInfoCardProps {
	player: SelfPlayerDto;
	session: SessionInfo;
}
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
					<EditProfile currentName={displayName} onNameUpdate={setDisplayName}/>
					<Button variant="destructive">
						<Link href="/reset-password">Reset Password</Link>
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}