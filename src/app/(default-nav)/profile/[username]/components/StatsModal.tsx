'use client';

import React from 'react';
import useSWR from 'swr';

import { getGetLadderLeaderboardByCompetitionUrl, getLadderLeaderboardByCompetition } from '@/api/bytefight';
import { EloGraph } from '@/app/(compete)/compete/[competition]/team/v2/EloHistory';
import { WDLView } from '@/app/(compete)/compete/[competition]/team/v2/WDLView';
import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	EloDisplay,
	ErrorBlock,
	GLICKO_UNRATED,
	LoadingBlock,
	RankDisplay,
} from '@/components';
import { DEFAULT_LADDER_SLUG } from '@/utils/competition';

interface StatsModalProps {
	competitionSlug: string;
	competitionName: string;
	teamUuid: string;
	teamName: string;
}

/** Rating and rank belong to a team's place on a ladder, so they come from that competition's leaderboard. */
function LadderStanding({ competitionSlug, teamUuid }: { competitionSlug: string; teamUuid: string }) {
	const { data: leaderboard, error } = useSWR(
		getGetLadderLeaderboardByCompetitionUrl(competitionSlug, DEFAULT_LADDER_SLUG),
		() => getLadderLeaderboardByCompetition(competitionSlug, DEFAULT_LADDER_SLUG),
	);

	if (!leaderboard) {
		return error ? <ErrorBlock>Failed to load rating and rank!</ErrorBlock> : <LoadingBlock text="Loading rating..." />;
	}

	const standing = leaderboard.find((team) => team.teamUuid === teamUuid);
	if (!standing) {
		return <p className="text-center text-muted-foreground">Not on the ranked leaderboard.</p>;
	}

	const unrated = standing.glicko === GLICKO_UNRATED;

	return (
		<div className="grid grid-cols-2 gap-3">
			<div className="border border-border p-3">
				<p className="text-sm text-muted-foreground">Rating</p>
				<EloDisplay className="text-2xl" value={unrated ? 'unrated' : standing.glicko} />
			</div>
			<div className="border border-border p-3">
				<p className="text-sm text-muted-foreground">Rank</p>
				<RankDisplay className="text-2xl" rank={unrated || !standing.rank ? null : standing.rank} />
			</div>
		</div>
	);
}

/** Everything is fetched client-side, and only once the dialog has been opened. */
export function StatsModal({ competitionSlug, competitionName, teamUuid, teamName }: StatsModalProps) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="secondary" size="sm" aria-label={`View stats for ${teamName} in ${competitionName}`}>
					Stats
				</Button>
			</DialogTrigger>
			<DialogContent className="max-w-3xl">
				<DialogHeader>
					<DialogTitle>{teamName}</DialogTitle>
					<DialogDescription>Stats for {competitionName}</DialogDescription>
				</DialogHeader>

				<div className="min-h-0 space-y-4 overflow-y-auto">
					<LadderStanding competitionSlug={competitionSlug} teamUuid={teamUuid} />
					<WDLView team={{ uuid: teamUuid, competition: { slug: competitionSlug } }} />
					<EloGraph teamUuid={teamUuid} className="shrink-0 max-xl:h-64 xl:h-64" />
				</div>
			</DialogContent>
		</Dialog>
	);
}
