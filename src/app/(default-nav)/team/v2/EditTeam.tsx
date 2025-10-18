"use client";

import React from "react";

import { postSetTeamName, postSetTeamQuote } from "@/api/post";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import useSWR, { mutate } from "swr";
import { Session } from "@supabase/supabase-js";
import { getMyGlickoHistory } from "@/api/get";

interface EditTeamProps {
	session: Session;
}
const QUOTE_MAX_LENGTH = 100;

import { PencilIcon } from "lucide-react";

export function EditTeam({session}: EditTeamProps) {
	const { data: team } = useSWR('/api/v1/team/my-team', () => getMyGlickoHistory(session.access_token));

  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [name, setName] = React.useState<string>(team?.name);
  const [quote, setQuote] = React.useState<string>(team?.quote);
  const [isSaving, setIsSaving] = React.useState(false);

  const handleCancel = () => {
		setName(team?.name);
		setQuote(team?.quote);
		setError(null); 
		setIsDialogOpen(false);
  };

  const handleSave = async () => {
		if (!name || !quote) return;


		setIsSaving(true);
		setError(null);

		try {
			let nameResult;
			let status = true;
			if (name != team?.name) {
				nameResult = await postSetTeamName(session.access_token, team?.id, name);
				if (nameResult.setName == "Succesfully updated!") {
					status = true
				} else {
					status = false
				} 
			}
			if (quote != team?.quote) {
				await postSetTeamQuote(session.access_token, team?.id, quote);
			}
			if (status) {
				setIsDialogOpen(false);
			} else {
				setError(nameResult.setName);
			} 
		} catch (error) {
			console.log(error);
			setError("Failed to update. Please try again.");
		} finally {
			if (error) {
				toast.error(error);
			} else {
				toast.success('Team updated successfully');
			}          
			setIsSaving(false);
			mutate('/api/v1/team/my-team');
		}
  }

  return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogTrigger asChild>
				<Button 
				variant="outline"
				onClick={() => {
					setError(null);
					setName(team?.name);
					setQuote(team?.quote);
					setIsDialogOpen(true);
				}}>
					<PencilIcon size="1em" />
					Edit Team
				</Button>
			</DialogTrigger>
			
			<DialogContent>

				<DialogHeader>
					<DialogTitle>
						Edit Team
					</DialogTitle>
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
					placeholder="Enter your name" />

					<Label htmlFor="quote">
						Quote
					</Label>
					<Input
					id="quote"
					value={quote}
					onChange={(e) => setQuote(e.target.value.slice(0, QUOTE_MAX_LENGTH))}
					placeholder="Enter your quote" />

					<div className="flex justify-end text-sm text-gray-500">
						{quote?.length ?? 0}/{QUOTE_MAX_LENGTH} characters
					</div>

					{error && <p className="text-sm text-red-600">{error}</p>}

				</div>

				<DialogFooter>
					<div className="flex flex-row gap-4 justify-end">
						<Button variant={"outline"} onClick={handleCancel}>
							Cancel
						</Button>
						<Button onClick={handleSave} disabled={isSaving || !quote?.trim() || !name?.trim()}>
							{isSaving ? "Saving..." : "Save"}
						</Button>
					</div>
				</DialogFooter>

			</DialogContent>
		</Dialog>
  )
}