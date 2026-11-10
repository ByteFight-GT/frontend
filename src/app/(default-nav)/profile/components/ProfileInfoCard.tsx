'use client';

import React from 'react';

import { SelfPlayerDto } from '@/api/model';
import { EditProfile } from './EditProfile';
import { Button, Card, CardContent, CardHeader } from '@/components';
import Link from 'next/link';
import { SessionInfo } from '@/api/get';

interface UserInfoCardProps {
	player: SelfPlayerDto;
	session: SessionInfo;
}

function ProfileField({
	label,
	value,
	className,
}: {
	label: string;
	value: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={className}>
			<h4 className="text-sm text-muted-foreground">{label}</h4>
			{value?
				<p>{value}</p>
			:
				<p className="text-muted-foreground">Not provided</p>
			}
		</div>
	);
}

const AVATARS_ENABLED = false;

export function UserInfoCard(props: UserInfoCardProps) {
	const [player, setPlayer] = React.useState(props.player);

	React.useEffect(() => {
		setPlayer(props.player);
	}, [props.player]);

	const fmtCreationDate = new Date(player.timestampsDto.createdAt).toLocaleDateString();

	return (
		<Card>
			<CardHeader>
				<h2>Profile Information</h2>
			</CardHeader>
			<CardContent className="space-y-4 mt-4">
				<div className="flex items-center gap-4">
					<div className="w-20 h-20 rounded-full border bg-muted flex items-center justify-center text-2xl font-semibold text-muted-foreground">
						{player.username.charAt(0).toUpperCase()}
					</div>
				</div>
				<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
					<ProfileField label="Username" value={player.username} />
					<ProfileField label="Email" value={props.session.user?.email} />
					<ProfileField label="Full Name" value={player.fullName} />
					<ProfileField label="Major" value={player.major} />
					<ProfileField label="School" value={player.school} />
					<ProfileField label="Account Created" value={fmtCreationDate} />
					<ProfileField
						label="Description"
						value={<span className="whitespace-pre-wrap">{player.description}</span>}
						className="lg:col-span-2"
					/>
					<ProfileField
						label="GitHub"
						value={
							player.githubLink ? (
								<Link href={player.githubLink} target="_blank" rel="noreferrer" className="underline">
									{player.githubLink}
								</Link>
							) : undefined
						}
					/>
					<ProfileField
						label="LinkedIn"
						value={
							player.linkedinLink ? (
								<Link href={player.linkedinLink} target="_blank" rel="noreferrer" className="underline">
									{player.linkedinLink}
								</Link>
							) : undefined
						}
					/>
					<ProfileField
						label="Website"
						value={
							player.websiteLink ? (
								<Link href={player.websiteLink} target="_blank" rel="noreferrer" className="underline">
									{player.websiteLink}
								</Link>
							) : undefined
						}
					/>
				</div>

				<div className="font-mono flex gap-2 flex-wrap text-sm text-muted-foreground">
					<p>uuid: {player.uuid}</p>
					<p>profile last updated: {new Date(player.timestampsDto.updatedAt).toLocaleDateString()}</p>
				</div>

				<div className='flex flex-wrap flex-col md:flex-row gap-2 mt-4'>
					<Button
						disabled={!AVATARS_ENABLED}
						title="Profile pictures are temporarily unavailable."
					>
						Change Profile Picture
					</Button>

					<EditProfile player={player} onSaved={setPlayer}/>

					<Button variant="secondary">
						<Link href="/reset-password">Reset Password</Link>
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}