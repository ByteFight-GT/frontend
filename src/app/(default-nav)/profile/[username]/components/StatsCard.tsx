import React from 'react';

import { ProfileStatsDto } from '@/api/model';
import { Card, CardContent, CardHeader, ErrorBlock } from '@/components';

interface StatsCardProps {
	/** null signals the lookup failed, as opposed to a player with no activity. */
	stats: ProfileStatsDto | null;
}

/**
 * Percentiles come from CUME_DIST() ordered descending, so they're a fraction in
 * (0, 1] where smaller means more games played, i.e. "top 5%".
 *
 * The webserver leaves the field null until the recompute job has run for the
 * player (ProfileStatsDto.notYetComputed()), and it arrives as a JSON null
 * rather than an absent key, so accept null as well as undefined here.
 */
function formatPercentile(percentile: number | null | undefined) {
	if (percentile == null) {
		return 'Top -- %';
	}

	// Round up so we never overstate the placement (top 0.4% reads as "Top 1%").
	return `Top ${Math.min(100, Math.max(1, Math.ceil(percentile * 100)))}%`;
}

function Stat({
	label,
	value,
	percentile,
}: {
	label: string;
	value: number;
	percentile: number | null | undefined;
}) {
	return (
		<div>
			<p className="text-sm text-muted-foreground">{label}</p>
			<div className="flex flex-wrap items-baseline gap-x-2">
				<p className="text-2xl font-mono font-semibold">{value.toLocaleString('en-US')}</p>
				<p className="text-sm text-muted-foreground">{formatPercentile(percentile)}</p>
			</div>
		</div>
	);
}

export function StatsCard({ stats }: StatsCardProps) {
	return (
		<Card>
			<CardHeader>
				<h2>Stats</h2>
			</CardHeader>
			<CardContent className="mt-4">
				{stats === null ? (
					<ErrorBlock>Failed to load stats!</ErrorBlock>
				) : (
					<div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
						<Stat
							label="Games Played"
							value={stats.gamesPlayed}
							percentile={stats.gamesPlayedPercentile}
						/>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
