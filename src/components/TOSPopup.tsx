"use client";

import React from 'react';
import Link from 'next/link';

import { type SelfAuthUserDto } from '@/api/model';
import { Button } from './Button/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './Dialog';
import { DISCORD_INVITE_URL, LATEST_TOS_TIMESTAMP } from '@/constants';
import { acceptTos } from '@/api/bytefight';
import { usePathname } from 'next/navigation';


type TOSPopupProps = Readonly<{
	currentUser: SelfAuthUserDto | null;
}>;
export function TOSPopup(props: TOSPopupProps) {
	const [acceptLoading, setAcceptLoading] = React.useState(false);
	const pathname = usePathname();
	
	const [shouldShow, setShouldShow] = React.useState(
		!!props.currentUser &&
		new Date(props.currentUser.lastAcceptedTos) < new Date(LATEST_TOS_TIMESTAMP)
	);

	// dont show if not logged in, or on TOS page itself
	if (pathname === "/tos") return null;
	if (!shouldShow) return null;


	async function handleAccept() {
		setAcceptLoading(true);
		try {
			await acceptTos();
			setShouldShow(false);
		} finally {
			setAcceptLoading(false);
		}
	}

	return (
		<Dialog modal open={shouldShow}>
			<DialogContent noCloseButton>

				<DialogHeader>
					<DialogTitle>Terms of Service Update</DialogTitle>
				</DialogHeader>

				<DialogDescription>
					ByteFight has updated its Terms of Service as of{" "}

					<span className="text-secondary-foreground">
						{new Date(LATEST_TOS_TIMESTAMP).toLocaleDateString()}
					</span>. 

					Please review and accept the new terms{" "}

					<Link href="/tos" className="underline text-primary">
						here
					</Link>{" "}

					to continue participating in ByteFight.
				</DialogDescription>

				<DialogFooter className="flex gap-2">
					<Button className="flex-1" asChild variant="secondary">
						<Link href={DISCORD_INVITE_URL} target="_blank">Questions?</Link>
					</Button>
					<Button className="flex-1" loading={acceptLoading} onClick={handleAccept}>Accept</Button>
				</DialogFooter>

			</DialogContent>
		</Dialog>
	);
};
