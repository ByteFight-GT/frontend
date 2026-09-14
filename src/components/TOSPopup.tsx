"use client";

import React from 'react';
import Link from 'next/link';

import { type SelfAuthUserDto } from '@/api/model';
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components';
import { DISCORD_INVITE_URL, LATEST_TOS_TIMESTAMP } from '@/constants';
import { acceptTos } from '@/api/bytefight';
import { usePathname } from 'next/navigation';


type TOSPopupProps = Readonly<{
	currentUser: SelfAuthUserDto | null;
}>;
export function TOSPopup(props: TOSPopupProps) {
	const [acceptLoading, setAcceptLoading] = React.useState(false);
	const pathname = usePathname();
	
	const hasAcceptedLatest = props.currentUser?.lastAcceptedTos === LATEST_TOS_TIMESTAMP;
	
	// dont show if not logged in, or on TOS page itself
	if (pathname === "/tos") return null;
	if (!props.currentUser || hasAcceptedLatest) return null;


	async function handleAccept() {
		setAcceptLoading(true);
		try {
			await acceptTos();
		} finally {
			setAcceptLoading(false);
		}
	}

	return (
		<Dialog open={!!props.currentUser && props.currentUser?.lastAcceptedTos !== LATEST_TOS_TIMESTAMP}>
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

				<DialogFooter>
					<div className="flex max-lg:flex-col lg:flex-row gap-2">
						<Button asChild variant="secondary">
							<Link href={DISCORD_INVITE_URL} target="_blank">Questions?</Link>
						</Button>
						<Button loading={acceptLoading} onClick={handleAccept}>Accept</Button>
					</div>
				</DialogFooter>

			</DialogContent>
		</Dialog>
	);
};
