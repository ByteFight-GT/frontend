'use client';

import React from 'react';

import { mutate } from 'swr'
import {
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Dialog,
	DialogTrigger
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { postSetPlayerName } from '@/api/post';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface EditProfileProps {
	currentName: string;
	onNameUpdate?: (newName: string) => void;
}
export function EditProfile({ currentName, onNameUpdate }: EditProfileProps) {
	const [isDialogOpen, setIsDialogOpen] = React.useState(false);
	const [name, setName] = React.useState<string>(currentName);
	const [isSaving, setIsSaving] = React.useState(false);

	const handleCancel = () => {
		setName(currentName);
		setIsDialogOpen(false);
	};

	const handleSave = async () => {
		if (!name) return;

		setIsSaving(true);

		const result = await postSetPlayerName(name);
		setIsDialogOpen(false);
		setIsSaving(false);
		if (!result?.success) {
			toast.error("Failed to set name", { description: result?.error });
			return { success: false };
		}

		toast.success('Name updated successfully');
		setIsDialogOpen(false);
		setIsSaving(false);
		if (onNameUpdate) {
			onNameUpdate(name);
		}
		mutate('/api/v1/player/me');
		return { success: true, data: result?.data };
	}

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogTrigger asChild>
				<Button onClick={() => {
					setName(currentName);
					setIsDialogOpen(true);
				}}>
					Edit Profile
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit your profile</DialogTitle>
					<DialogDescription>
						Make changes to fields. Click save when done.
					</DialogDescription>
				</DialogHeader>
				<div className="grid w-full items-center gap-1.5">
					<Label htmlFor="name">
						Name
					</Label>
					<Input
						id="name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Enter your name"
					/>
				</div>
				<DialogFooter>
					<div className="flex flex-row gap-4 justify-end">
						<Button variant={"outline"} onClick={handleCancel}>
							Cancel
						</Button>
						<Button onClick={handleSave} disabled={isSaving || !name.trim()}>
							{isSaving ? "Saving..." : "Save"}
						</Button>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}