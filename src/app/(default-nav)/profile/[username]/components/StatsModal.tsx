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
	TeamName,
} from '@/components';
import { DEFAULT_LADDER_SLUG } from '@/utils/competition';

interface StatsModalProps {
	competitionSlug: string;
	competitionName: string;
	teamUuid: string;
	teamName: string;
}

/** Rating and rank belong to a team's place on a ladder, so they come from that competition's leaderboard. */
function StatsContent({ competitionSlug, competitionName, teamUuid, teamName }: StatsModalProps) {
	const { data: leaderboard, error } = useSWR(
		getGetLadderLeaderboardByCompetitionUrl(competitionSlug, DEFAULT_LADDER_SLUG),
		() => getLadderLeaderboardByCompetition(competitionSlug, DEFAULT_LADDER_SLUG),
	);

	const standing = leaderboard?.find((team) => team.teamUuid === teamUuid);
	const unrated = standing?.glicko === GLICKO_UNRATED;

	return (
		<>
			<div className="flex flex-col items-start gap-x-4 gap-y-1 pr-6 sm:flex-row sm:items-center">
				<div className="min-w-0 break-words text-2xl font-bold sm:text-3xl">
					<TeamName
					competitionSlug={competitionSlug}
					teamName={teamName}
					teamUuid={teamUuid}
					teamType={standing?.type}
					showTeamTypeBadge />
				</div>
				{standing && (
					<div className="flex flex-shrink-0 items-center gap-4 text-2xl sm:text-3xl" data-testid="standing">
						<EloDisplay value={unrated ? 'unrated' : standing.glicko} />
						<RankDisplay rank={unrated || !standing.rank ? null : standing.rank} />
					</div>
				)}
			</div>

			<hr />

			<div className="min-h-0 space-y-4 overflow-y-auto">
				{!leaderboard && !error && <LoadingBlock text="Loading rating..." />}
				{error && <ErrorBlock>Failed to load rating and rank!</ErrorBlock>}
				{leaderboard && !standing && <p className="text-muted-foreground">Not on the ranked leaderboard.</p>}
				<WDLView team={{ uuid: teamUuid, competition: { slug: competitionSlug } }} />
				<EloGraph teamUuid={teamUuid} className="shrink-0 max-xl:h-64 xl:h-64" />
			</div>
		</>
	);
}

/** Everything is fetched client-side, and only once the dialog has been opened. */
export function StatsModal(props: StatsModalProps) {
	const { competitionName, teamName } = props;
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="secondary" size="sm" aria-label={`View stats for ${teamName} in ${competitionName}`}>
					Stats
				</Button>
			</DialogTrigger>
			<DialogContent className="max-w-3xl">
				<DialogTitle>{competitionName}</DialogTitle>
				<StatsContent {...props} />
			</DialogContent>
		</Dialog>
	);
}
