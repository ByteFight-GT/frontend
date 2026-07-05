'use client';

import React from 'react';
import { toast } from 'sonner';

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SelfPlayerDto, SelfUserDto } from '@/api/model';
import { getAvatar, uploadAvatar } from '@/api/bytefight';
import { ApiError } from '@/app/types/api-error';
import { EditProfile } from './EditProfile';
import { ProfilePictureDialog } from './ProfilePictureDialog';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SessionInfo } from '@/api/get';

interface UserInfoCardProps {
	player: SelfPlayerDto;
	session: SessionInfo;
}
export function UserInfoCard(props: UserInfoCardProps) {
	const [displayName, setDisplayName] = React.useState<string>(props.player.username);
	const [isPfpDialogOpen, setIsPfpDialogOpen] = React.useState(false);
	const [avatarUrl, setAvatarUrl] = React.useState<string | null>(null);

	React.useEffect(() => {
		setDisplayName(props.player.username);
	}, [props.player.username]);

	// Load the current avatar (if any). A 404 just means none has been uploaded yet.
	const loadAvatar = React.useCallback(async () => {
		try {
			const avatar = await getAvatar();
			setAvatarUrl(avatar.downloadLink?.uri ?? null);
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) {
				setAvatarUrl(null);
				return;
			}
			// Non-404 errors: leave whatever we had; not worth interrupting the page.
		}
	}, []);

	React.useEffect(() => {
		loadAvatar();
	}, [loadAvatar]);

	const fmtCreationDate = new Date(props.player.timestampsDto.createdAt).toLocaleDateString();

	const handlePfpSave = async (croppedImageBlob: Blob) => {
		// The dialog produces a nameless PNG blob; wrap it in a named File so the
		// multipart upload carries a ".png" filename (the backend validates by extension).
		const file = new File([croppedImageBlob], 'avatar.png', { type: 'image/png' });

		const uploadPromise = uploadAvatar({ file });
		toast.promise(uploadPromise, {
			loading: 'Uploading profile picture...',
			success: 'Profile picture updated.',
			error: (error) => {
				if (error instanceof ApiError) {
					return error.problem?.detail ?? 'Failed to upload profile picture.';
				}
				return 'Failed to upload profile picture.';
			},
		});

		// Refresh the displayed avatar once the upload succeeds.
		uploadPromise.then(loadAvatar).catch(() => {});
	};

	return (
		<Card>
			<CardHeader>
				<h2>Profile Information</h2>
			</CardHeader>
			<CardContent className="space-y-4 mt-4">
				<div className="flex items-center gap-4">
					{avatarUrl ? (
						// eslint-disable-next-line @next/next/no-img-element
						<img
							src={avatarUrl}
							alt="Profile picture"
							className="w-20 h-20 rounded-full object-cover border"
						/>
					) : (
						<div className="w-20 h-20 rounded-full border bg-muted flex items-center justify-center text-2xl font-semibold text-muted-foreground">
							{displayName.charAt(0).toUpperCase()}
						</div>
					)}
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
					<Button onClick={() => setIsPfpDialogOpen(true)}>
						Change Profile Picture
					</Button>
					<EditProfile currentName={displayName} onNameUpdate={setDisplayName}/>
					<Button variant="destructive">
						<Link href="/reset-password">Reset Password</Link>
					</Button>
				</div>
			</CardContent>

			<ProfilePictureDialog
				isOpen={isPfpDialogOpen}
				onClose={() => setIsPfpDialogOpen(false)}
				onSave={handlePfpSave}
			/>
		</Card>
	)
}