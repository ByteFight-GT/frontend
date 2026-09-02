import React from 'react';

import { PublicPlayerDto } from '@/api/model';
import { Card, CardContent, CardHeader } from '@/components';

import { cleanText } from '../profileText';

interface AboutCardProps {
	player: PublicPlayerDto;
}

export function AboutCard({ player }: AboutCardProps) {
	const description = cleanText(player.description);

	return (
		<Card>
			<CardHeader>
				<h2>About</h2>
			</CardHeader>
			<CardContent className="mt-4">
				{description ? (
					<p className="whitespace-pre-line text-secondary-foreground">
						{description}
					</p>
				) : (
					<p className="text-sm text-center text-muted-foreground">
						{player.username} hasn&apos;t written a bio yet.
					</p>
				)}
			</CardContent>
		</Card>
	);
}
