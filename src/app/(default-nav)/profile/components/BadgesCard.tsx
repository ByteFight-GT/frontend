'use client'

import React from 'react'
import { Badge, Card, CardContent, CardHeader } from "@/components";
import { getPlayer } from '@/api/get';
import useSWR from 'swr'
import { ErrorBlock, LoadingBlock } from '@/components';

export function BadgesCard() {
	const { data: player, error } = useSWR('/api/v1/player/me', () => getPlayer());

	return (
		<Card className="md:col-span-2">
			<CardHeader>
				<h2>Badges</h2>
			</CardHeader>
			<CardContent>
				{error?
					<ErrorBlock>Failed to load profile badges!</ErrorBlock> 
				:!player?
					<LoadingBlock text="Loading profile badges..." />
				:/* else: */
					player.badges && player.badges.length > 0? (
						<div className="flex flex-wrap gap-2">
							{player.badges.map((badge: string) => (
								<Badge key={badge} variant="secondary">
									{badge}
								</Badge>
							))}
						</div>
					) : (
						<p className="text-sm text-center text-muted-foreground">
							No badges earned yet.
						</p>
					)
				}
			</CardContent>
		</Card>
	)
}