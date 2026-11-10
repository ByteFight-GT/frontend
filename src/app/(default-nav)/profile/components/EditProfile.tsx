'use client';

import React from 'react';
import { mutate } from 'swr';
import { toast } from 'sonner';
import { updateCurrentPlayer } from '@/api/bytefight';
import { SelfPlayerDto, UpdatePlayerProfileDto } from '@/api/model';
import {
	Button,
	Input,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Dialog,
	DialogTrigger,
	Textarea,
} from "@/components";


const getDraft = (player: SelfPlayerDto): UpdatePlayerProfileDto => ({
	description: player.description ?? '',
	fullName: player.fullName ?? '',
	githubLink: player.githubLink ?? '',
	linkedinLink: player.linkedinLink ?? '',
	major: player.major ?? '',
	school: player.school ?? '',
	username: player.username,
	websiteLink: player.websiteLink ?? '',
});

type EditProfileProps = {
	player: SelfPlayerDto;
	onSaved?: (player: SelfPlayerDto) => void;
};
export function EditProfile({ player, onSaved }: EditProfileProps) {
	const [isDialogOpen, setIsDialogOpen] = React.useState(false);
	const [draft, setDraft] = React.useState<UpdatePlayerProfileDto>(() => getDraft(player));
	const [isSaving, setIsSaving] = React.useState(false);

	const openDialog = () => {
		setDraft(getDraft(player));
		setIsDialogOpen(true);
	};

	const handleCancel = () => {
		setDraft(getDraft(player));
		setIsDialogOpen(false);
	};

	const updateDraftField = (field: keyof UpdatePlayerProfileDto, value: string) => {
		setDraft((current) => ({ ...current, [field]: value }));
	};

	const handleSave = async () => {
		if (!draft.username?.trim()) return;

		setIsSaving(true);
		try {
			const savedPlayer = await updateCurrentPlayer({
				...draft,
				username: draft.username.trim(),
			});

			onSaved?.(savedPlayer);
			setIsDialogOpen(false);
			await mutate('/api/v1/player/me');
			toast.success('Profile updated successfully');
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Please try again.';
			toast.error('Failed to update profile', { description: message });
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogTrigger asChild>
				<Button onClick={openDialog}>Edit Profile</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit your profile</DialogTitle>
					<DialogDescription>
						Make changes to your profile. Click save when done.
					</DialogDescription>
				</DialogHeader>
				<div className="flex flex-col p-2 gap-4 overflow-y-auto pr-2">
					<Input
						label="Username"
						id="profile-username"
						value={draft.username ?? ''}
						onChange={(event) => updateDraftField('username', event.target.value)}
						placeholder="Enter your username"
						disabled={isSaving}
						required
					/>
					<Input
						label='Full Name'
						id="profile-fullName"
						value={draft.fullName ?? ''}
						onChange={(event) => updateDraftField('fullName', event.target.value)}
						placeholder="Enter your full name"
						disabled={isSaving}
					/>
					<Textarea
						label='Profile Description'
						id="profile-description"
						className="resize-none"
						value={draft.description ?? ''}
						onChange={(event) => updateDraftField('description', event.target.value)}
						placeholder="a quote or something..."
						disabled={isSaving}
					/>
					<Input
						label="Major"
						id="profile-major"
						value={draft.major ?? ''}
						onChange={(event) => updateDraftField('major', event.target.value)}
						placeholder="Enter your major"
						disabled={isSaving}
					/>
					<Input
						label="School"
						id="profile-school"
						value={draft.school ?? ''}
						onChange={(event) => updateDraftField('school', event.target.value)}
						placeholder="Enter your school"
						disabled={isSaving}
					/>
					<Input
						label="GitHub URL"
						id="profile-githubLink"
						value={draft.githubLink ?? ''}
						onChange={(event) => updateDraftField('githubLink', event.target.value)}
						placeholder="Enter your GitHub URL"
						disabled={isSaving}
					/>
					<Input
						label="LinkedIn URL"
						id="profile-linkedinLink"
						value={draft.linkedinLink ?? ''}
						onChange={(event) => updateDraftField('linkedinLink', event.target.value)}
						placeholder="Enter your LinkedIn URL"
						disabled={isSaving}
					/>
					<Input
						label="Website URL"
						id="profile-websiteLink"
						value={draft.websiteLink ?? ''}
						onChange={(event) => updateDraftField('websiteLink', event.target.value)}
						placeholder="Enter your website URL"
						disabled={isSaving}
					/>
				</div>
				<DialogFooter>
					<div className="flex flex-row justify-end gap-4">
						<Button variant="outline" onClick={handleCancel} disabled={isSaving}>
							Cancel
						</Button>
						<Button onClick={handleSave} disabled={isSaving || !draft.username?.trim()}>
							{isSaving ? "Saving..." : "Save"}
						</Button>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
