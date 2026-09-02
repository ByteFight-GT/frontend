import React from 'react';
import Link from 'next/link';

import { Button, ErrorBlock, GenericPage } from '@/components';

export default function ProfileNotFoundPage() {
	return (
		<GenericPage>
			<div className="flex flex-col items-center justify-center gap-4 py-12">
				<ErrorBlock>Profile not found!</ErrorBlock>
				<p className="text-muted-foreground">
					No ByteFight player is using that username.
				</p>

				<Button asChild variant="secondary">
					<Link href="/">Back to Home</Link>
				</Button>
			</div>
		</GenericPage>
	);
}
