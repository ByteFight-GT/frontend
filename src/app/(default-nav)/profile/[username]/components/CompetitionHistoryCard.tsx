import React from 'react';
import Link from 'next/link';

import { PlayerCompetitionDto, PublicPlayerDto } from '@/api/model';
import { Card, CardContent, CardHeader, ErrorBlock, RankDisplay, TeamName } from '@/components';
import { UserName } from '@/components/UserName/UserName';

interface CompetitionHistoryCardProps {
	player: PublicPlayerDto;
	/** null signals the lookup failed, as opposed to an empty history. */
	competitions: PlayerCompetitionDto[] | null;
}

function TeamMembers({ entry, ownerUuid }: { entry: PlayerCompetitionDto; ownerUuid: string }) {
	// teamMembers is omitted entirely when the team opted out of listing members
	// (Team.displayMembers), which is distinct from a team having none.
	if (!entry.teamMembers) {
		return <p className="text-sm italic text-muted-foreground mt-2">Members Hidden</p>;
	}

	if (entry.teamMembers.length === 0) {
		return <p className="text-sm italic text-muted-foreground mt-2">No members</p>;
	}

	return (
		<div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2">
			<span className="text-sm text-muted-foreground">Team members:</span>
			{entry.teamMembers.map((member) => (
				<UserName
					key={member.uuid}
					className="text-sm"
					username={member.username}
					// Don't link the profile we're already on.
					profileLink={member.uuid === ownerUuid ? undefined : `/profile/${member.username}`}
				/>
			))}
		</div>
	);
}

function CompetitionEntry({ entry, ownerUuid }: { entry: PlayerCompetitionDto; ownerUuid: string }) {
	return (
		<li className="py-4 first:pt-0 last:pb-0">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<div className="min-w-0">
					<Link
						href={`/compete/${entry.competitionSlug}`}
						className="text-sm text-muted-foreground hover:text-secondary-foreground hover:underline"
					>
						{entry.competitionName}
					</Link>
					<div className="text-lg">
						<TeamName
							competitionSlug={entry.competitionSlug}
							teamName={entry.teamName}
							teamUuid={entry.teamUuid}
						/>
					</div>
				</div>

				<div className="shrink-0 text-right">
					<p className="text-xs text-muted-foreground">Leaderboard Rank</p>
					{entry.leaderboardRank != null ? (
						<RankDisplay rank={entry.leaderboardRank} />
					) : (
						<p className="text-sm italic text-muted-foreground">Unranked</p>
					)}
				</div>
			</div>

			<TeamMembers entry={entry} ownerUuid={ownerUuid} />
		</li>
	);
}

export function CompetitionHistoryCard({ player, competitions }: CompetitionHistoryCardProps) {
	return (
		<Card>
			<CardHeader>
				<h2>Competition History</h2>
			</CardHeader>
			<CardContent className="mt-4">
				{competitions === null ? (
					<ErrorBlock>Failed to load competition history!</ErrorBlock>
				) : competitions.length === 0 ? (
					<p className="text-sm text-center text-muted-foreground">
						{player.username} hasn&apos;t joined a team yet.
					</p>
				) : (
					<ul className="divide-y divide-[hsl(var(--border))]">
						{competitions.map((entry) => (
							<CompetitionEntry
								key={`${entry.competitionSlug}-${entry.teamUuid}`}
								entry={entry}
								ownerUuid={player.uuid}
							/>
						))}
					</ul>
				)}
			</CardContent>
		</Card>
	);
}
